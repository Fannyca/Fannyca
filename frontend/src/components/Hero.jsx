// =========================================================
// Hero.jsx — Sección principal: título serif gigante + retrato
// =========================================================
import React from "react";                                  // Núcleo React
import { useTranslation } from "react-i18next";            // Traducciones
import { ArrowRight } from "lucide-react";                 // Icono flecha del CTA

export default function Hero() {
  const { t } = useTranslation();                          // Hook de traducción

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative bg-[var(--ink)] text-[var(--cream)] pt-[120px] pb-16 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* === Columna izquierda: kicker + título serif + subtítulo + CTA === */}
        <div className="lg:col-span-6 relative animate-fade-up">
          {/* Kicker pequeño con línea horizontal */}
          <div
            data-testid="hero-kicker"
            className="text-[11px] tracking-[0.42em] text-[var(--cream)] mb-12 line-cream"
          >
            {t("hero.kicker")}
          </div>

          {/* Paginador 01/05 en columna izquierda */}
          <div className="absolute -left-2 top-32 hidden sm:flex flex-col items-start text-[12px] tracking-[0.32em] text-[var(--cream)]">
            <span>{t("hero.page")}</span>
            <span className="h-12 w-px bg-[var(--cream)] my-3" />
            <span>{t("hero.total")}</span>
          </div>

          {/* Título serif con itálica decorativa */}
          <h1
            data-testid="hero-title"
            className="font-serif-ed text-[64px] sm:text-[88px] lg:text-[112px] leading-[0.95] tracking-[-0.02em] text-[var(--cream)] pl-0 sm:pl-16"
          >
            <span className="block">{t("hero.titleA")}</span>
            <span className="block italic">{t("hero.titleB")}</span>
          </h1>

          {/* Subtítulo */}
          <p
            data-testid="hero-subtitle"
            className="mt-10 max-w-[440px] text-[15px] leading-[1.7] text-[#cbbf9c] pl-0 sm:pl-16"
          >
            {t("hero.subtitle")}
          </p>

          {/* CTA principal — botón negro con flecha */}
          <a
            data-testid="hero-cta"
            href="#works"
            className="btn-ink mt-12 ml-0 sm:ml-16 inline-flex"
          >
            <span>{t("hero.cta")}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* === Columna derecha: retrato editorial del artista === */}
        <div className="lg:col-span-6 relative animate-fade-up delay-200">
          <div className="relative w-full aspect-[16/9] lg:aspect-[4/5]">
            <img
              src="/works/marti-hero.jpg"
              alt="Martí Riba ilustrador retratado en blanco y negro"
              className="w-full h-full object-cover object-center hero-portrait"
              data-testid="hero-portrait"
            />
            {/* Firma decorativa del artista */}
            <div className="absolute right-2 bottom-4 font-serif-ed italic text-[18px] text-[var(--cream)]/80 select-none">
              Martí Riba.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
