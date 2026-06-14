// =========================================================
// api.js — Cliente axios configurado para el backend
// =========================================================
import axios from "axios";                                  // Cliente HTTP

// URL base del backend, leída de las variables de entorno (jamás hardcodear).
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND_URL}/api`;               // Prefijo /api para todas las rutas

// Instancia axios reutilizable.
export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,                                    // Envía cookies httpOnly (sesión admin)
});

// Helper para formatear errores de FastAPI (puede llegar string o array).
export function formatApiErrorDetail(detail) {
  if (detail == null) return "Something went wrong.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail))
    return detail.map((e) => (e && typeof e.msg === "string" ? e.msg : JSON.stringify(e))).join(" ");
  if (detail && typeof detail.msg === "string") return detail.msg;
  return String(detail);
}
