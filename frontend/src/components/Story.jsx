// =========================================================
// Story.jsx — Sección "Conoce mi historia" con la biografía del PDF
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";

export default function Story() {
  const { t } = useTranslation();
  // Lista de párrafos biográficos provenientes del JSON de traducciones.
  const paragraphs = t("story.paragraphs", { returnObjects: true });
  // Hitos / momentos clave (timeline editorial)
  const milestones = t("story.milestones", { returnObjects: true });

  return (
    <section
      id="story"
      data-testid="story-section"
      className="bg-[var(--ink)] text-[var(--cream)] border-t border-[var(--border-ed)] py-20 lg:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-6 line-gold">
          {t("story.kicker")}
        </div>
        <h2
          data-testid="story-title"
          className="font-serif-ed text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.05] mb-12 max-w-[900px]"
        >
          {t("story.title")}
        </h2>

        {/* Párrafos biográficos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 mb-16">
          {Array.isArray(paragraphs) &&
            paragraphs.map((p, i) => (
              <p
                key={i}
                data-testid={`story-p-${i}`}
                className={`text-[15px] leading-[1.8] text-[#cbbf9c] text-justify ${i === 0 ? "font-serif-ed text-[20px] italic text-[var(--cream)] md:col-span-2" : ""}`}
              >
                {p}
              </p>
            ))}
        </div>

        {/* Timeline de hitos */}
        <div className="border-t border-[var(--border-ed)] pt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {Array.isArray(milestones) &&
            milestones.map((m, i) => (
              <div key={i} data-testid={`story-milestone-${i}`}>
                <div className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-3">
                  {m.year}
                </div>
                <div className="font-serif-ed text-[22px] text-[var(--cream)] mb-2 leading-tight">
                  {m.title}
                </div>
                <p className="text-[13.5px] leading-[1.7] text-[#a89e83]">{m.desc}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
