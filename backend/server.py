# ===================================================================
# server.py — Backend FastAPI para el portfolio de Martí Riba
# ===================================================================
# Cada bloque está comentado en español línea por línea para
# facilitar el aprendizaje y mantenimiento del código.
# ===================================================================

# -- 1) Cargar variables de entorno ANTES de cualquier otro import --
from dotenv import load_dotenv                # Lee el fichero .env y carga las variables
from pathlib import Path                       # Manejo de rutas multiplataforma
ROOT_DIR = Path(__file__).parent               # Directorio donde reside este archivo
load_dotenv(ROOT_DIR / ".env")                 # Carga el .env del backend

# -- 2) Imports estándar --
import os                                      # Acceso a variables de entorno
import logging                                 # Logger del backend
import secrets                                 # Generación de tokens seguros
from datetime import datetime, timezone, timedelta  # Manejo de fechas con zona horaria
from typing import List, Optional, Annotated   # Tipado estático

# -- 3) Imports de terceros --
import bcrypt                                  # Hashing de contraseñas
import jwt                                     # Generación/validación de JWT
from bson import ObjectId                      # Identificadores nativos de MongoDB
from fastapi import FastAPI, APIRouter, HTTPException, Depends, Request, Response, status  # Núcleo FastAPI
from starlette.middleware.cors import CORSMiddleware  # CORS
from motor.motor_asyncio import AsyncIOMotorClient    # Driver MongoDB async
from pydantic import BaseModel, Field, EmailStr, ConfigDict, BeforeValidator  # Validación con Pydantic v2

# ===================================================================
# 4) Conexión a MongoDB
# ===================================================================
mongo_url = os.environ["MONGO_URL"]            # URL de Mongo desde .env (obligatoria)
client = AsyncIOMotorClient(mongo_url)         # Cliente async
db = client[os.environ["DB_NAME"]]             # Base de datos seleccionada

# ===================================================================
# 5) Configuración JWT
# ===================================================================
JWT_ALGORITHM = "HS256"                        # Algoritmo simétrico HMAC-SHA256
ACCESS_TOKEN_MINUTES = 60 * 12                 # Duración del access token (12h, panel admin)
REFRESH_TOKEN_DAYS = 7                         # Duración del refresh token (7 días)

def get_jwt_secret() -> str:
    """Devuelve el secreto JWT desde la variable de entorno."""
    return os.environ["JWT_SECRET"]            # Lanza KeyError si no está definido (fail fast)

# ===================================================================
# 6) Utilidades de contraseña (bcrypt)
# ===================================================================
def hash_password(password: str) -> str:
    """Crea un hash bcrypt seguro de la contraseña en texto plano."""
    salt = bcrypt.gensalt()                    # Genera un salt aleatorio
    hashed = bcrypt.hashpw(password.encode("utf-8"), salt)  # Aplica bcrypt
    return hashed.decode("utf-8")              # Lo guardamos como str en Mongo

def verify_password(plain: str, hashed: str) -> bool:
    """Verifica si una contraseña en texto plano coincide con el hash."""
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))

# ===================================================================
# 7) Utilidades de JWT
# ===================================================================
def create_access_token(user_id: str, email: str) -> str:
    """Crea un access token JWT (corto)."""
    payload = {
        "sub": user_id,                                                          # subject = id usuario
        "email": email,                                                          # email para conveniencia
        "exp": datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_MINUTES),  # expiración
        "type": "access",                                                        # tipo de token
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)        # Firma y codifica

def create_refresh_token(user_id: str) -> str:
    """Crea un refresh token JWT (largo)."""
    payload = {
        "sub": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=REFRESH_TOKEN_DAYS),
        "type": "refresh",
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)

# ===================================================================
# 8) Modelos Pydantic
# ===================================================================
# PyObjectId: validador que convierte ObjectId <-> str para serialización JSON
def _validate_object_id(v):
    if isinstance(v, ObjectId):
        return str(v)
    if isinstance(v, str) and ObjectId.is_valid(v):
        return v
    raise ValueError("Invalid ObjectId")

PyObjectId = Annotated[str, BeforeValidator(_validate_object_id)]  # Alias reutilizable

class UserOut(BaseModel):
    """Modelo de salida para datos de usuario (nunca incluye password_hash)."""
    model_config = ConfigDict(extra="ignore", populate_by_name=True)
    id: str = Field(alias="_id")
    email: EmailStr
    name: str
    role: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class ArtworkBase(BaseModel):
    """Campos comunes de una obra de arte (entrada y salida)."""
    title: str                                  # Título de la obra (p.ej. "Quentin Tarantino")
    subject: Optional[str] = None               # Persona o tema retratado
    category: str = "editorial"                 # Categoría (editorial / branding / personal)
    image_url: str                              # URL pública de la imagen
    description: Optional[str] = None           # Descripción libre
    year: Optional[int] = None                  # Año de creación
    order: int = 0                              # Orden de aparición (menor = primero)

class ArtworkCreate(ArtworkBase):
    """Modelo de creación (sin id)."""
    pass

class ArtworkUpdate(BaseModel):
    """Modelo de actualización parcial — todos los campos opcionales."""
    title: Optional[str] = None
    subject: Optional[str] = None
    category: Optional[str] = None
    image_url: Optional[str] = None
    description: Optional[str] = None
    year: Optional[int] = None
    order: Optional[int] = None

class Artwork(ArtworkBase):
    """Modelo de salida para una obra (incluye id)."""
    id: str
    created_at: datetime

class ContactCreate(BaseModel):
    """Datos enviados por el formulario público de contacto."""
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    subject: Optional[str] = Field(default=None, max_length=160)
    message: str = Field(min_length=1, max_length=4000)

class ContactMessage(ContactCreate):
    id: str
    created_at: datetime
    read: bool = False

# ===================================================================
# 9) Creación de la app FastAPI y router /api
# ===================================================================
app = FastAPI(title="Martí Riba Portfolio API")  # App principal
api_router = APIRouter(prefix="/api")            # Todas las rutas backend deben llevar /api

# ===================================================================
# 10) Dependencia: obtener usuario actual desde cookie o Bearer
# ===================================================================
async def get_current_user(request: Request) -> dict:
    """Obtiene el usuario autenticado a partir del access_token (cookie o header)."""
    token = request.cookies.get("access_token")  # Primero intentamos por cookie httpOnly
    if not token:                                # Si no hay cookie, probamos Authorization header
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:                                # Sin token => 401
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])  # Decodifica y verifica firma/expiración
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})           # Busca el usuario en BD
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user["_id"] = str(user["_id"])                                              # Convertimos ObjectId a str
        user.pop("password_hash", None)                                             # Nunca devolvemos el hash
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def require_admin(user: dict = Depends(get_current_user)) -> dict:
    """Comprueba además que el usuario tiene rol admin."""
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin role required")
    return user

# ===================================================================
# 11) Endpoints de autenticación
# ===================================================================
@api_router.post("/auth/login")
async def login(payload: LoginRequest, response: Response):
    """Login por email/contraseña. Devuelve usuario y crea cookies httpOnly."""
    email = payload.email.lower().strip()                                          # Normaliza email
    user = await db.users.find_one({"email": email})                               # Busca usuario
    if not user or not verify_password(payload.password, user["password_hash"]):    # Credenciales inválidas
        raise HTTPException(status_code=401, detail="Credenciales inválidas")
    user_id = str(user["_id"])                                                     # id como str
    access = create_access_token(user_id, email)                                   # Genera tokens
    refresh = create_refresh_token(user_id)
    # Cookies httpOnly: el JS del navegador no puede leerlas (más seguro frente XSS)
    response.set_cookie("access_token", access, httponly=True, secure=True, samesite="none", max_age=ACCESS_TOKEN_MINUTES * 60, path="/")
    response.set_cookie("refresh_token", refresh, httponly=True, secure=True, samesite="none", max_age=REFRESH_TOKEN_DAYS * 86400, path="/")
    return {
        "id": user_id,
        "email": email,
        "name": user.get("name", "Admin"),
        "role": user.get("role", "admin"),
        "access_token": access,                                                    # También exponemos el token (uso opcional Bearer)
    }

@api_router.post("/auth/logout")
async def logout(response: Response, _user: dict = Depends(get_current_user)):
    """Borra las cookies de sesión."""
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"ok": True}

@api_router.get("/auth/me")
async def me(user: dict = Depends(get_current_user)):
    """Devuelve los datos del usuario autenticado."""
    return {"id": user["_id"], "email": user["email"], "name": user.get("name", ""), "role": user.get("role", "admin")}

# ===================================================================
# 12) Endpoints públicos: Galería y Contacto
# ===================================================================
@api_router.get("/artworks", response_model=List[Artwork])
async def list_artworks():
    """Devuelve la lista pública de obras ordenadas por campo `order`."""
    cursor = db.artworks.find({}).sort([("order", 1), ("created_at", -1)])         # Orden ascendente por `order`
    docs = await cursor.to_list(length=500)                                        # Máximo 500 obras
    result = []
    for d in docs:
        d["id"] = str(d.pop("_id"))                                                # Renombramos _id -> id
        if isinstance(d.get("created_at"), str):                                   # Por si está como ISO string
            d["created_at"] = datetime.fromisoformat(d["created_at"])
        result.append(Artwork(**d))
    return result

@api_router.post("/contact", response_model=ContactMessage, status_code=201)
async def create_contact(payload: ContactCreate):
    """Recibe el formulario público de contacto y lo persiste en MongoDB."""
    doc = payload.model_dump()                                                     # Convierte a dict
    doc["created_at"] = datetime.now(timezone.utc)                                 # Fecha de creación
    doc["read"] = False                                                            # Marcado como no leído
    res = await db.contact_messages.insert_one(doc)                                # Inserta en Mongo
    doc["id"] = str(res.inserted_id)                                               # Añade el id
    doc.pop("_id", None)                                                           # Quitamos _id por si acaso
    return ContactMessage(**doc)

# ===================================================================
# 13) Endpoints protegidos: CRUD de obras + lectura de mensajes
# ===================================================================
@api_router.post("/admin/artworks", response_model=Artwork, status_code=201)
async def admin_create_artwork(payload: ArtworkCreate, _admin: dict = Depends(require_admin)):
    """Crea una nueva obra (solo admin)."""
    doc = payload.model_dump()
    doc["created_at"] = datetime.now(timezone.utc)
    res = await db.artworks.insert_one(doc)
    doc["id"] = str(res.inserted_id)
    doc.pop("_id", None)
    return Artwork(**doc)

@api_router.put("/admin/artworks/{artwork_id}", response_model=Artwork)
async def admin_update_artwork(artwork_id: str, payload: ArtworkUpdate, _admin: dict = Depends(require_admin)):
    """Actualiza parcialmente una obra existente."""
    if not ObjectId.is_valid(artwork_id):                                          # Validamos formato del id
        raise HTTPException(status_code=400, detail="Invalid artwork id")
    update_data = {k: v for k, v in payload.model_dump().items() if v is not None}  # Sólo campos no nulos
    if not update_data:                                                            # Nada que actualizar
        raise HTTPException(status_code=400, detail="No fields to update")
    res = await db.artworks.find_one_and_update(
        {"_id": ObjectId(artwork_id)},
        {"$set": update_data},
        return_document=True,
    )
    if not res:
        raise HTTPException(status_code=404, detail="Artwork not found")
    res["id"] = str(res.pop("_id"))
    return Artwork(**res)

@api_router.delete("/admin/artworks/{artwork_id}")
async def admin_delete_artwork(artwork_id: str, _admin: dict = Depends(require_admin)):
    """Borra una obra."""
    if not ObjectId.is_valid(artwork_id):
        raise HTTPException(status_code=400, detail="Invalid artwork id")
    res = await db.artworks.delete_one({"_id": ObjectId(artwork_id)})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Artwork not found")
    return {"ok": True, "deleted_id": artwork_id}

@api_router.get("/admin/messages", response_model=List[ContactMessage])
async def admin_list_messages(_admin: dict = Depends(require_admin)):
    """Lista los mensajes del formulario de contacto."""
    cursor = db.contact_messages.find({}).sort("created_at", -1)
    docs = await cursor.to_list(length=500)
    out = []
    for d in docs:
        d["id"] = str(d.pop("_id"))
        out.append(ContactMessage(**d))
    return out

# ===================================================================
# 14) Endpoint sanity check
# ===================================================================
@api_router.get("/")
async def root():
    return {"message": "Martí Riba API", "status": "ok"}

# ===================================================================
# 15) Seed: admin + galería inicial con las 6 obras del PDF + extras
# ===================================================================
SEED_ARTWORKS = [
    # Las 6 caricaturas que aparecen en el PDF original
    {"title": "Quentin Tarantino",  "subject": "Quentin Tarantino", "category": "editorial", "image_url": "https://images.unsplash.com/photo-1635260191916-511fa73aa2dd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwyfHxnZW9tZXRyaWMlMjBjYXJpY2F0dXJlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzgxNDA1NDM4fDA&ixlib=rb-4.1.0&q=85", "description": "Caricatura geométrica del director.", "year": 2014, "order": 1},
    {"title": "Woody Allen",        "subject": "Woody Allen",       "category": "editorial", "image_url": "https://images.unsplash.com/photo-1569309338532-a0c01062acc8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBjYXJpY2F0dXJlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzgxNDA1NDM4fDA&ixlib=rb-4.1.0&q=85", "description": "Retrato geométrico del cineasta.", "year": 2014, "order": 2},
    {"title": "Greta Garbo",        "subject": "Greta Garbo",       "category": "editorial", "image_url": "https://images.unsplash.com/photo-1653590590390-771cf729ec44?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHw0fHxnZW9tZXRyaWMlMjBjYXJpY2F0dXJlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzgxNDA1NDM4fDA&ixlib=rb-4.1.0&q=85", "description": "Icono del Hollywood clásico.",   "year": 2013, "order": 3},
    {"title": "Nicole Kidman",      "subject": "Nicole Kidman",     "category": "editorial", "image_url": "https://images.unsplash.com/photo-1697551468537-8882f0c03a90?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxpbGx1c3RyYXRvciUyMHBvcnRyYWl0JTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwwfHx8fDE3ODE0MDU0Mzd8MA&ixlib=rb-4.1.0&q=85", "description": "Retrato editorial publicado en ABC News Toronto.", "year": 2015, "order": 4},
    {"title": "Morgan Freeman",     "subject": "Morgan Freeman",    "category": "editorial", "image_url": "https://images.unsplash.com/photo-1637761566180-9dbde4fdab77?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBkcmF3aW5nJTIwc3R1ZGlvJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwwfHx8fDE3ODE0MDU0Mzh8MA&ixlib=rb-4.1.0&q=85", "description": "Retrato a tinta del actor.",     "year": 2015, "order": 5},
    {"title": "Peter Jackson",      "subject": "Peter Jackson",     "category": "editorial", "image_url": "https://images.unsplash.com/photo-1737908820898-b505109a3b6a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwzfHxnZW9tZXRyaWMlMjBjYXJpY2F0dXJlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzgxNDA1NDM4fDA&ixlib=rb-4.1.0&q=85", "description": "Director neozelandés en clave geométrica.", "year": 2016, "order": 6},
    # Obras extra (placeholder) para enriquecer la galería
    {"title": "Bosque interior",     "subject": "Naturaleza",        "category": "personal",  "image_url": "https://images.unsplash.com/photo-1490604001847-b712b0c2f967?w=800&q=80&auto=format&fit=crop", "description": "Ilustración personal — bosque y silueta.", "year": 2020, "order": 7},
    {"title": "Montañas de tinta",   "subject": "Paisaje",           "category": "personal",  "image_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80&auto=format&fit=crop", "description": "Tinta china sobre papel.",            "year": 2021, "order": 8},
    {"title": "El búho",             "subject": "Fauna",             "category": "branding",  "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80&auto=format&fit=crop", "description": "Ilustración para campaña editorial.", "year": 2022, "order": 9},
    {"title": "Flor caída",          "subject": "Botánica",          "category": "branding",  "image_url": "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80&auto=format&fit=crop", "description": "Estudio botánico a tinta.",          "year": 2023, "order": 10},
]

async def seed_admin_and_data():
    """Crea índices, admin y obras iniciales si no existen."""
    # Índices necesarios
    await db.users.create_index("email", unique=True)
    await db.artworks.create_index([("order", 1)])
    # Admin (idempotente)
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@martiriba.com").lower()
    admin_password = os.environ.get("ADMIN_PASSWORD", "ChangeMe123!")
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        await db.users.insert_one({
            "email": admin_email,
            "password_hash": hash_password(admin_password),
            "name": "Martí Riba",
            "role": "admin",
            "created_at": datetime.now(timezone.utc),
        })
        logger.info("Admin user created: %s", admin_email)
    elif not verify_password(admin_password, existing["password_hash"]):
        # Si la contraseña del .env ha cambiado, sincronizamos el hash
        await db.users.update_one({"email": admin_email}, {"$set": {"password_hash": hash_password(admin_password)}})
        logger.info("Admin password updated for %s", admin_email)
    # Galería inicial (sólo si la colección está vacía)
    count = await db.artworks.count_documents({})
    if count == 0:
        now = datetime.now(timezone.utc)
        docs = [{**a, "created_at": now} for a in SEED_ARTWORKS]
        await db.artworks.insert_many(docs)
        logger.info("Seeded %d artworks", len(docs))

# ===================================================================
# 16) Registrar router y middleware
# ===================================================================
app.include_router(api_router)                  # Monta /api/*

app.add_middleware(
    CORSMiddleware,                             # Middleware CORS
    allow_credentials=True,                     # Permitimos cookies entre dominios
    allow_origin_regex=".*",                    # En desarrollo aceptamos cualquier origen
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===================================================================
# 17) Logging y eventos de ciclo de vida
# ===================================================================
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def on_startup():
    await seed_admin_and_data()                 # Garantiza datos mínimos al arrancar

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()                              # Cierra la conexión a Mongo al apagar
