// =========================================================
// About.jsx — Sección "Sobre mí" sobre fondo negro + galería 5 obras
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

// Recibe la lista de obras del backend; usa las primeras 5 como vista previa.
export default function About({ artworks = [] }) {
  const { t } = useTranslation();
  const preview = artworks.slice(0, 5);                    // Las 5 primeras obras para la galería visual

  return (
    <section
      id="about"
      data-testid="about-section"
      className="bg-[var(--ink)] text-[var(--cream)]"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* === Columna izquierda: texto === */}
        <div className="lg:col-span-4 flex flex-col justify-center">
          <div
            data-testid="about-kicker"
            className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-10 line-gold"
          >
            {t("about.kicker")}
          </div>
          <h2
            data-testid="about-title"
            className="font-serif-ed text-[40px] sm:text-[48px] leading-[1.05] tracking-[-0.01em]"
          >
            <span className="block">{t("about.titleA")}</span>
            <span className="block">{t("about.titleB")}</span>
            <span className="block italic">{t("about.titleC")}</span>
          </h2>
          <p className="mt-8 text-[14.5px] leading-[1.8] text-[#d4cdb8] max-w-[420px]">
            {t("about.body")}
          </p>
          <a
            href="#process"
            data-testid="about-cta"
            className="mt-10 inline-flex items-center gap-4 border border-[var(--gold)]/60 hover:border-[var(--gold)] px-6 py-4 text-[11px] tracking-[0.32em] transition-colors w-fit"
          >
            <span>{t("about.cta")}</span>
            <ArrowRight className="w-4 h-4 text-[var(--gold)]" />
          </a>
        </div>

        {/* === Columna derecha: galería de 5 ilustraciones verticales === */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {preview.map((a, idx) => (
            <div
              key={a.id || idx}
              data-testid={`about-tile-${idx}`}
              className="aspect-[3/4] overflow-hidden bg-[#0e0e0e] group"
            >
              <img
                src={a.image_url}
                alt={a.title}
                className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
