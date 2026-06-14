// =========================================================
// Hero.jsx — Sección hero (foto a la derecha sin texto azul)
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
      className="relative bg-[var(--ink)] text-[var(--cream)] min-h-screen overflow-hidden"
    >
      {/* === Capa de fondo: foto cubre toda la sección (sin el texto azul) === */}
      <div className="absolute inset-0">
        <img
          src="/works/marti-hero-clean.jpg"
          alt="Martí Riba ilustrador retratado en blanco y negro"
          data-testid="hero-portrait"
          className="w-full h-full object-cover object-center opacity-95"
        />
        {/* Degradado de izquierda a derecha que protege la columna de texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--ink)] via-[var(--ink)]/55 to-[var(--ink)]/10" />
        {/* Degradado vertical para suavizar bordes superior/inferior */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-transparent to-[var(--ink)]/40" />
      </div>

      {/* === Contenido === */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 w-full min-h-screen flex flex-col justify-center pt-32 pb-24">
        <div className="grid grid-cols-12 gap-6 items-end">
          {/* Paginador 01/05 */}
          <div className="hidden md:flex col-span-1 flex-col items-start gap-3 text-[11px] tracking-[0.32em] text-[var(--cream)]/70">
            <span className="text-[var(--gold)]">{t("hero.page")}</span>
            <span className="h-14 w-px bg-[var(--gold)]/60" />
            <span>{t("hero.total")}</span>
          </div>

          {/* Texto principal — ocupa más de la mitad izquierda */}
          <div className="col-span-12 md:col-span-11 lg:col-span-8">
            <div data-testid="hero-kicker" className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-8 line-gold">
              {t("hero.kicker")}
            </div>

            <h1
              data-testid="hero-title"
              className="font-serif-ed font-medium leading-[0.92] tracking-[-0.025em] text-[var(--cream)] text-[56px] sm:text-[88px] lg:text-[120px]"
            >
              <span className="hero-title-mask block"><span>{t("hero.titleA")}</span></span>
              <span className="hero-title-mask delay-1 block italic">
                <span>{t("hero.titleB")}</span>
              </span>
            </h1>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-end max-w-[900px]">
              <p data-testid="hero-subtitle" className="text-[16px] leading-[1.7] text-[var(--cream)]/80 max-w-[420px]">
                {t("hero.subtitle")}
              </p>
              <a data-testid="hero-cta" href="#works" className="btn-ink w-fit lg:justify-self-start">
                <span>{t("hero.cta")}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Firma decorativa */}
      <div className="absolute right-8 lg:right-12 bottom-24 z-10 font-serif-ed italic text-[24px] lg:text-[36px] text-[var(--cream)]/40 select-none rotate-[-6deg]">
        Martí Riba.
      </div>

      {/* Indicador de scroll */}
      <div className="scroll-cue" aria-hidden="true">SCROLL</div>
    </section>
  );
}
