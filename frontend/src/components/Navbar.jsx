// =========================================================
// Navbar.jsx — Cabecera con logo, menú, selector de idioma y CTA
// =========================================================
import React, { useState } from "react";
import { useTranslation } from "react-i18next";            // Hook para traducciones
import { Link, useNavigate } from "react-router-dom";      // Navegación SPA
import { Menu, X } from "lucide-react";                    // Iconos del menú móvil

// Lista de idiomas soportados con su emoji-bandera correspondiente.
const LANGS = [
  { code: "es", flag: "🇪🇸", short: "ES" },
  { code: "en", flag: "🇬🇧", short: "EN" },
  { code: "ca", flag: "🏴", short: "CA" },                // Bandera catalana (representación neutra)
];

export default function Navbar() {
  const { t, i18n } = useTranslation();                    // t() traduce; i18n cambia idioma
  const [open, setOpen] = useState(false);                 // Estado del menú móvil
  const navigate = useNavigate();                          // Navegación programática

  // Cambia el idioma activo y lo persiste vía i18next-browser-languagedetector.
  const changeLang = (code) => i18n.changeLanguage(code);

  // Enlaces de navegación (cada uno hace scroll a una sección anchor #id).
  const links = [
    { id: "home",    label: t("nav.home") },
    { id: "about",   label: t("nav.about") },
    { id: "works",   label: t("nav.works") },
    { id: "process", label: t("nav.process") },
    { id: "style",   label: t("nav.style") },
    { id: "contact", label: t("nav.contact") },
  ];

  return (
    <header
      data-testid="site-header"
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="bg-[var(--ink)]/90 backdrop-blur-md border-b border-[var(--border-ed)]">
        <div className="max-w-[1600px] mx-auto flex items-stretch h-[80px]">
          {/* === Logo en caja negra a la izquierda === */}
          <Link
            to="/"
            data-testid="logo-link"
            className="bg-[var(--ink-soft)] text-[var(--cream)] flex items-center justify-center px-7 -ml-0 border-r border-[var(--border-ed)]"
            onClick={() => setOpen(false)}
          >
            <div className="font-serif-ed leading-none text-center">
              <div className="text-[20px] tracking-[0.18em] text-[var(--gold)]">MARTÍ</div>
              <div className="text-[20px] tracking-[0.18em] text-[var(--gold)]">RIBA</div>
            </div>
          </Link>

          {/* === Navegación central (desktop) === */}
          <nav className="hidden lg:flex flex-1 items-center justify-center gap-10">
            {links.map((l) => (
              <a
                key={l.id}
                href={`/#${l.id}`}
                data-testid={`nav-link-${l.id}`}
                className="text-[12px] tracking-[0.28em] font-medium text-[var(--ink)] hover:text-[var(--gold)] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* === Selector de idioma + CTA === */}
          <div className="hidden lg:flex items-center gap-3 pr-6">
            <div className="flex items-center gap-1 mr-3" data-testid="lang-switcher">
              {LANGS.map((lng) => (
                <button
                  key={lng.code}
                  data-testid={`lang-${lng.code}`}
                  onClick={() => changeLang(lng.code)}
                  className={`flex items-center gap-1 text-[11px] tracking-[0.2em] px-2 py-1 transition-colors ${
                    i18n.language?.startsWith(lng.code)
                      ? "text-[var(--cream)] border-b border-[var(--gold)]"
                      : "text-[#7a705a] hover:text-[var(--cream)]"
                  }`}
                  aria-label={`Switch language to ${lng.short}`}
                >
                  <span className="text-base leading-none">{lng.flag}</span>
                  <span>{lng.short}</span>
                </button>
              ))}
            </div>
            <a
              data-testid="cta-hablemos"
              href="/#contact"
              className="btn-ghost-gold inline-flex items-center"
            >
              {t("nav.cta")}
            </a>
          </div>

          {/* === Toggle móvil === */}
          <button
            data-testid="mobile-toggle"
            className="lg:hidden ml-auto px-5"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* === Menú móvil === */}
        {open && (
          <div className="lg:hidden border-t border-[var(--border-ed)] bg-[var(--ink)]">
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`/#${l.id}`}
                  data-testid={`m-nav-link-${l.id}`}
                  onClick={() => setOpen(false)}
                  className="text-[13px] tracking-[0.28em] font-medium text-[var(--cream)]"
                >
                  {l.label}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-ed)]">
                {LANGS.map((lng) => (
                  <button
                    key={lng.code}
                    data-testid={`m-lang-${lng.code}`}
                    onClick={() => changeLang(lng.code)}
                    className={`flex items-center gap-1 text-[12px] tracking-[0.2em] px-2 py-1 ${
                      i18n.language?.startsWith(lng.code) ? "text-[var(--cream)] border-b border-[var(--gold)]" : "text-[#7a705a]"
                    }`}
                  >
                    <span className="text-base leading-none">{lng.flag}</span>
                    <span>{lng.short}</span>
                  </button>
                ))}
              </div>
              <a
                href="/#contact"
                data-testid="m-cta-hablemos"
                onClick={() => setOpen(false)}
                className="btn-ghost-gold text-center mt-3"
              >
                {t("nav.cta")}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
