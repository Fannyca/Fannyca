// =========================================================
// Gallery.jsx — Galería completa de obras (las 6 del PDF + extras)
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";

export default function Gallery({ artworks = [] }) {
  const { t } = useTranslation();
  return (
    <section
      id="works"
      data-testid="gallery-section"
      className="bg-[var(--ink)] text-[var(--cream)] py-20 lg:py-28"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div className="text-[11px] tracking-[0.42em] text-[var(--cream)] mb-6 line-cream">
              {t("works.kicker")}
            </div>
            <h2
              data-testid="gallery-title"
              className="font-serif-ed text-[48px] lg:text-[68px] leading-[1] tracking-[-0.01em] text-[var(--cream)]"
            >
              {t("works.title")}
            </h2>
          </div>
          <p className="max-w-[480px] text-[15px] leading-[1.7] text-[#cbbf9c]">
            {t("works.subtitle")}
          </p>
        </div>

        {/* Grid editorial de obras */}
        <div className="editorial-grid" data-testid="gallery-grid">
          {artworks.map((a, idx) => (
            <article
              key={a.id || idx}
              className="artwork-tile"
              data-testid={`artwork-${idx}`}
            >
              <img src={a.image_url} alt={a.title} loading="lazy" />
              <div className="tile-overlay">
                <div className="text-[10px] tracking-[0.32em] text-[var(--gold)] mb-2 uppercase">
                  {a.category || "editorial"}
                </div>
                <div className="font-serif-ed text-[22px] text-[var(--cream)] leading-tight">
                  {a.title}
                </div>
                {a.year && (
                  <div className="text-[11px] tracking-[0.2em] text-[#cbbf9c] mt-1">
                    {a.year}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
