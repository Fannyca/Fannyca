// =========================================================
// AuthContext.js — Contexto de autenticación admin
// =========================================================
import React, { createContext, useContext, useEffect, useState } from "react"; // Hooks de React
import { api, formatApiErrorDetail } from "../lib/api";    // Cliente axios y helper de errores

const AuthCtx = createContext(null);                       // Contexto vacío inicialmente

export function AuthProvider({ children }) {
  // null = comprobando sesión; objeto = autenticado; false = no autenticado
  const [user, setUser] = useState(null);

  // Al montar, intentamos /auth/me. Si responde 200 hay sesión válida; si 401 no.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get("/auth/me");
        if (!cancelled) setUser(data);
      } catch {
        if (!cancelled) setUser(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // Función de login: POST /auth/login con email+password
  const login = async (email, password) => {
    try {
      const { data } = await api.post("/auth/login", { email, password });
      setUser(data);                                       // Guardamos usuario
      return { ok: true };
    } catch (e) {
      return { ok: false, error: formatApiErrorDetail(e.response?.data?.detail) || e.message };
    }
  };

  // Función de logout: POST /auth/logout
  const logout = async () => {
    try { await api.post("/auth/logout"); } catch { /* ignoramos errores */ }
    setUser(false);
  };

  return (
    <AuthCtx.Provider value={{ user, login, logout, setUser }}>
      {children}
    </AuthCtx.Provider>
  );
}

// Hook de consumo del contexto.
export function useAuth() {
  return useContext(AuthCtx);
}
