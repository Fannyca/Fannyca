// =========================================================
// Hero.jsx — Sección hero cinemática (estilo galería de arte)
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative bg-[var(--ink)] text-[var(--cream)] min-h-screen overflow-hidden flex items-center"
    >
      {/* === Imagen full-bleed con desvanecido === */}
      <div className="absolute inset-0">
        <img
          src="/works/marti-hero.jpg"
          alt="Martí Riba"
          data-testid="hero-portrait"
          className="w-full h-full object-cover object-center opacity-90"
        />
        {/* Capa de degradado para legibilidad de la tipografía */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--ink)] via-[var(--ink)]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-transparent to-[var(--ink)]/40" />
      </div>

      {/* === Contenido === */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 w-full pt-32 pb-24 grid grid-cols-12 gap-6 items-end">
        {/* Paginador 01/05 vertical */}
        <div className="hidden md:flex col-span-1 flex-col items-start gap-3 text-[11px] tracking-[0.32em] text-[var(--cream)]/70">
          <span className="text-[var(--gold)]">{t("hero.page")}</span>
          <span className="h-14 w-px bg-[var(--gold)]/60" />
          <span>{t("hero.total")}</span>
        </div>

        {/* Texto principal */}
        <div className="col-span-12 md:col-span-11 lg:col-span-9">
          <div data-testid="hero-kicker" className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-8 line-gold">
            {t("hero.kicker")}
          </div>

          <h1
            data-testid="hero-title"
            className="font-serif-ed font-medium leading-[0.92] tracking-[-0.025em] text-[var(--cream)] text-[64px] sm:text-[100px] lg:text-[148px]"
          >
            <span className="hero-title-mask block"><span>{t("hero.titleA")}</span></span>
            <span className="hero-title-mask delay-1 block italic text-[var(--cream)]">
              <span>{t("hero.titleB")}</span>
            </span>
          </h1>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-end max-w-[1000px]">
            <p data-testid="hero-subtitle" className="text-[16px] leading-[1.7] text-[var(--cream)]/80 max-w-[440px]">
              {t("hero.subtitle")}
            </p>
            <a data-testid="hero-cta" href="#works" className="btn-ink w-fit lg:justify-self-end">
              <span>{t("hero.cta")}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Firma decorativa */}
      <div className="absolute right-8 lg:right-16 bottom-32 lg:bottom-40 z-10 font-serif-ed italic text-[28px] lg:text-[40px] text-[var(--cream)]/30 select-none rotate-[-6deg]">
        Martí Riba.
      </div>

      {/* Indicador de scroll */}
      <div className="scroll-cue" aria-hidden="true">SCROLL</div>
    </section>
  );
}
