// =========================================================
// CookieBanner.jsx — Banner RGPD con consentimiento granular
// =========================================================
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Cookie, Shield } from "lucide-react";

// Clave en localStorage donde se guarda el consentimiento.
const STORAGE_KEY = "mr_cookie_consent_v1";

// Lectura/escritura del consentimiento desde fuera (futuras integraciones).
export const getConsent = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); }
  catch { return null; }
};
const saveConsent = (data) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...data, ts: new Date().toISOString() }));

export default function CookieBanner() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);                 // ¿Banner visible?
  const [details, setDetails] = useState(false);           // Vista de configuración avanzada
  const [prefs, setPrefs] = useState({ analytics: false, marketing: false });

  // Al montar, mostramos el banner si todavía no hay consentimiento.
  useEffect(() => {
    const c = getConsent();
    if (!c) setOpen(true);
  }, []);

  // Acepta todas las cookies
  const acceptAll = () => {
    saveConsent({ essential: true, analytics: true, marketing: true });
    setOpen(false);
  };
  // Rechaza todo lo no esencial
  const rejectAll = () => {
    saveConsent({ essential: true, analytics: false, marketing: false });
    setOpen(false);
  };
  // Guarda preferencias personalizadas
  const savePrefs = () => {
    saveConsent({ essential: true, ...prefs });
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      data-testid="cookie-banner"
      className="fixed bottom-0 left-0 right-0 z-[70] p-4 sm:p-6 pointer-events-none"
    >
      <div className="max-w-[1100px] mx-auto bg-[var(--ink-soft)] border border-[var(--gold)]/40 shadow-2xl pointer-events-auto animate-fade-up">
        {!details ? (
          // === Vista simple ===
          <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 flex gap-4">
              <Cookie className="w-8 h-8 text-[var(--gold)] shrink-0 mt-1" strokeWidth={1.2} />
              <div>
                <div className="font-serif-ed text-[20px] text-[var(--cream)] mb-2">
                  {t("cookies.title")}
                </div>
                <p className="text-[13px] leading-[1.6] text-[#cbbf9c]">
                  {t("cookies.message")}{" "}
                  <Link to="/cookies" className="underline underline-offset-[4px] text-[var(--gold)] hover:text-[var(--cream)]">
                    {t("cookies.policyLink")}
                  </Link>{" · "}
                  <Link to="/privacidad" className="underline underline-offset-[4px] text-[var(--gold)] hover:text-[var(--cream)]">
                    {t("cookies.privacyLink")}
                  </Link>
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-2">
              <button onClick={acceptAll} data-testid="cookie-accept" className="btn-ink justify-center">
                {t("cookies.accept")}
              </button>
              <div className="flex gap-2">
                <button onClick={rejectAll} data-testid="cookie-reject" className="flex-1 px-4 py-3 text-[11px] tracking-[0.28em] border border-[var(--border-ed)] text-[var(--cream)] hover:border-[var(--gold)] transition">
                  {t("cookies.reject")}
                </button>
                <button onClick={() => setDetails(true)} data-testid="cookie-configure" className="flex-1 px-4 py-3 text-[11px] tracking-[0.28em] border border-[var(--border-ed)] text-[var(--cream)] hover:border-[var(--gold)] transition">
                  {t("cookies.configure")}
                </button>
              </div>
            </div>
          </div>
        ) : (
          // === Vista avanzada: switches por categoría ===
          <div className="p-6 lg:p-8" data-testid="cookie-details">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-[var(--gold)]" strokeWidth={1.2} />
              <div className="font-serif-ed text-[22px] text-[var(--cream)]">
                {t("cookies.detailsTitle")}
              </div>
            </div>

            {/* Esencial — siempre activa */}
            <CookieRow
              title={t("cookies.essentialTitle")}
              desc={t("cookies.essentialDesc")}
              checked
              disabled
            />
            <CookieRow
              title={t("cookies.analyticsTitle")}
              desc={t("cookies.analyticsDesc")}
              checked={prefs.analytics}
              onChange={(v) => setPrefs((p) => ({ ...p, analytics: v }))}
              testid="toggle-analytics"
            />
            <CookieRow
              title={t("cookies.marketingTitle")}
              desc={t("cookies.marketingDesc")}
              checked={prefs.marketing}
              onChange={(v) => setPrefs((p) => ({ ...p, marketing: v }))}
              testid="toggle-marketing"
            />

            <div className="flex flex-wrap gap-2 mt-6 justify-end">
              <button onClick={() => setDetails(false)} className="px-4 py-3 text-[11px] tracking-[0.28em] text-[#cbbf9c] hover:text-[var(--cream)]">
                {t("cookies.back")}
              </button>
              <button onClick={rejectAll} className="px-4 py-3 text-[11px] tracking-[0.28em] border border-[var(--border-ed)] text-[var(--cream)] hover:border-[var(--gold)] transition">
                {t("cookies.reject")}
              </button>
              <button onClick={savePrefs} data-testid="cookie-save" className="btn-ink">
                {t("cookies.save")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Fila de toggle por categoría
function CookieRow({ title, desc, checked, onChange, disabled, testid }) {
  return (
    <div className="py-4 border-t border-[var(--border-ed)] flex items-start justify-between gap-4">
      <div className="max-w-[640px]">
        <div className="text-[13px] tracking-[0.18em] uppercase text-[var(--cream)] mb-1">{title}</div>
        <p className="text-[12.5px] leading-[1.6] text-[#a89e83]">{desc}</p>
      </div>
      <label className={`relative inline-flex h-6 w-11 shrink-0 ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}>
        <input
          type="checkbox"
          checked={!!checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          className="sr-only peer"
          data-testid={testid}
        />
        <span className="absolute inset-0 bg-[var(--border-ed)] peer-checked:bg-[var(--gold)] transition" />
        <span className="absolute top-0.5 left-0.5 h-5 w-5 bg-[var(--cream)] transition peer-checked:translate-x-5" />
      </label>
    </div>
  );
}
