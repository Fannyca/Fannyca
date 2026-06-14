// =========================================================
// About.jsx — Sección "Sobre mí" (sin galería duplicada)
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

export default function About() {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      data-testid="about-section"
      className="bg-[var(--ink)] text-[var(--cream)] border-t border-[var(--border-ed)]"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* === Columna izquierda: foto del artista en su estudio === */}
        <div className="lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden bg-[var(--ink-soft)]">
            <img
              src="https://images.unsplash.com/photo-1765029582791-7daa2b796431?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxhcnRpc3QlMjBkcmF3aW5nJTIwc3R1ZGlvJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwwfHx8fDE3ODE0MDU0Mzh8MA&ixlib=rb-4.1.0&q=85"
              alt="Martí Riba en su estudio"
              className="w-full h-full object-cover grayscale-[20%]"
              data-testid="about-portrait"
            />
          </div>
        </div>

        {/* === Columna derecha: texto + CTA === */}
        <div className="lg:col-span-7 lg:pl-8">
          <div
            data-testid="about-kicker"
            className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-8 line-gold"
          >
            {t("about.kicker")}
          </div>
          <h2
            data-testid="about-title"
            className="font-serif-ed text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.05] tracking-[-0.01em]"
          >
            <span className="block">{t("about.titleA")}</span>
            <span className="block">{t("about.titleB")}</span>
            <span className="block italic">{t("about.titleC")}</span>
          </h2>
          <p className="mt-8 text-[15px] leading-[1.8] text-[#cbbf9c] max-w-[560px]">
            {t("about.body")}
          </p>
          <a
            href="#story"
            data-testid="about-cta"
            className="mt-10 inline-flex items-center gap-4 border border-[var(--gold)]/60 hover:border-[var(--gold)] px-6 py-4 text-[11px] tracking-[0.32em] text-[var(--cream)] transition-colors w-fit"
          >
            <span>{t("about.cta")}</span>
            <ArrowRight className="w-4 h-4 text-[var(--gold)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
