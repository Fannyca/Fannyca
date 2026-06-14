// =========================================================
// Gallery.jsx — Galería con lightbox + animaciones de entrada
// =========================================================
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Lightbox from "./Lightbox";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Gallery({ artworks = [] }) {
  const { t } = useTranslation();
  const [lbIndex, setLbIndex] = useState(null);    // Índice de obra abierta en lightbox
  useScrollReveal([artworks.length]);                                // Activa reveal cuando cambian las obras

  return (
    <section
      id="works"
      data-testid="gallery-section"
      className="bg-[var(--ink)] text-[var(--cream)] py-24 lg:py-32"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 reveal">
          <div>
            <div className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-6 line-gold">
              {t("works.kicker")}
            </div>
            <h2
              data-testid="gallery-title"
              className="font-serif-ed text-[56px] lg:text-[96px] leading-[0.95] tracking-[-0.02em] text-[var(--cream)]"
            >
              <span className="italic">{t("works.title")}</span>
            </h2>
          </div>
          <p className="max-w-[480px] text-[15px] leading-[1.7] text-[#cbbf9c]">
            {t("works.subtitle")}
          </p>
        </div>

        {/* Grid editorial — clic abre lightbox */}
        <div className="editorial-grid" data-testid="gallery-grid">
          {artworks.map((a, idx) => (
            <button
              key={a.id || idx}
              onClick={() => setLbIndex(idx)}
              data-testid={`artwork-${idx}`}
              className={`artwork-tile text-left reveal reveal-delay-${(idx % 3) + 1}`}
              aria-label={`Abrir ${a.title}`}
            >
              <img src={a.image_url} alt={a.title} loading="lazy" />
              <div className="tile-overlay">
                <div className="text-[10px] tracking-[0.32em] text-[var(--gold)] mb-2 uppercase">
                  {a.category || "editorial"}
                </div>
                <div className="font-serif-ed text-[24px] text-[var(--cream)] leading-tight">
                  {a.title}
                </div>
                {a.year && (
                  <div className="text-[11px] tracking-[0.2em] text-[#cbbf9c] mt-1">
                    {a.year}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        items={artworks}
        index={lbIndex}
        onClose={() => setLbIndex(null)}
        onIndex={(i) => setLbIndex(i)}
      />
    </section>
  );
}
