// =========================================================
// AdminLogin.jsx — Pantalla de acceso al panel de administración
// =========================================================
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";          // Contexto de autenticación
import { useNavigate, Navigate } from "react-router-dom";

export default function AdminLogin() {
  const { t } = useTranslation();
  const { user, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Si ya está autenticado, redirige al dashboard.
  if (user && user.id) return <Navigate to="/admin" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    const res = await login(email, password);              // Llama AuthContext.login
    setLoading(false);
    if (res.ok) navigate("/admin", { replace: true });
    else setErr(res.error || "Error");
  };

  return (
    <div className="min-h-screen bg-[var(--ink)] flex items-center justify-center px-6">
      <form
        onSubmit={onSubmit}
        data-testid="admin-login-form"
        className="w-full max-w-[420px] bg-[var(--ink-soft)] border border-[var(--border-ed)] p-10"
      >
        <div className="text-[10px] tracking-[0.42em] text-[var(--gold)] mb-3">MARTÍ RIBA</div>
        <h1 className="font-serif-ed text-3xl mb-8 text-[var(--cream)]">{t("admin.loginTitle")}</h1>
        <label className="text-[11px] tracking-[0.32em] text-[var(--cream)]" htmlFor="login-email">{t("admin.email")}</label>
        <input
          id="login-email" type="email" required value={email}
          onChange={(e) => setEmail(e.target.value)}
          data-testid="login-email"
          className="input-ed-dark mb-5"
        />
        <label className="text-[11px] tracking-[0.32em] text-[var(--cream)]" htmlFor="login-password">{t("admin.password")}</label>
        <input
          id="login-password" type="password" required value={password}
          onChange={(e) => setPassword(e.target.value)}
          data-testid="login-password"
          className="input-ed-dark mb-6"
        />
        {err && (
          <div data-testid="login-error" className="text-red-400 text-[12px] mb-4">{err}</div>
        )}
        <button
          type="submit"
          disabled={loading}
          data-testid="login-submit"
          className="btn-ink w-full justify-center disabled:opacity-50"
        >
          {loading ? "..." : t("admin.login")}
        </button>
      </form>
    </div>
  );
}
