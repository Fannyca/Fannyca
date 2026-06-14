# PRD — Portfolio Martí Riba (ES / EN / CAT)

## Problema original
> "construyeme esta web en español ingles y catalan identica a la imagen y dame el codigo con comentarios linea x linea y en la galeria de obras ponme las que estan en el pdf"

## Stack
- Frontend: React 19 + React Router 7 + Tailwind + Shadcn + react-i18next + sonner + framer-motion + lucide-react
- Backend: FastAPI + Motor (MongoDB) + PyJWT + bcrypt
- Auth admin: JWT (httpOnly cookies)

## Personas
- **Visitante** — Editor o cliente potencial que descubre el porfolio del ilustrador.
- **Admin (Martí Riba)** — gestiona la galería de obras y lee los mensajes de contacto.

## Requisitos centrales
- UI editorial idéntica a la referencia (logo caja negra, hero serif gigante, fondo crema + secciones negras + acentos oro).
- Multidioma ES / EN / CAT con selector visible (banderas) en el menú.
- Galería con 6 obras del PDF (Tarantino, Woody Allen, Greta Garbo, Nicole Kidman, Morgan Freeman, Peter Jackson) + 4 obras extras.
- Formulario de contacto funcional que persiste mensajes.
- Panel admin protegido (`/admin/login` → `/admin`) con CRUD de obras y bandeja de mensajes.
- Código con comentarios línea por línea en español.

## Implementado (2026-06-14)
- Backend `server.py`: `/api/` health, `/api/artworks` público, `/api/contact` público, `/api/auth/login|logout|me`, `/api/admin/artworks` (POST/PUT/DELETE), `/api/admin/messages`. Seed automático de admin + 10 obras.
- Frontend páginas: `Home`, `AdminLogin`, `AdminDashboard`.
- Frontend componentes: `Navbar` (selector idioma + CTA), `Hero`, `About`, `Pillars`, `Clients`, `Quote`, `Gallery`, `Process`, `Contact`, `Footer`.
- i18n: `locales/es.json`, `locales/en.json`, `locales/ca.json` con detección automática.
- AuthContext con cookies httpOnly (SameSite=None, Secure).
- Testing: 14/14 backend pytest, 100% flujos frontend (testing_agent_v3 iter 1).

## Backlog priorizado
### P1
- Lockout por intentos fallidos en `/api/auth/login` (5 fallos / 15 min).
- Subida de imágenes propias para obras (S3 / Cloudinary) en lugar de URL externa.
- SEO: meta tags por idioma + OpenGraph + sitemap.
- Página de detalle por obra (`/works/:id`).

### P2
- Migrar `@app.on_event` a lifespan context manager.
- CORS allowlist explícito en producción.
- Animaciones de entrada con framer-motion en cada sección.
- Endpoint `PATCH /admin/messages/{id}/read` para marcar como leído.

### P3
- Newsletter (signup) + integración Resend/SendGrid.
- Modo claro/oscuro alternativo.
- Exportar mensajes a CSV.

## Credenciales
- Admin: `admin@martiriba.com` / `MartiRiba2026!` (también en `/app/memory/test_credentials.md`).
