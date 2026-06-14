// =========================================================
// Process.jsx — Sección "Proceso" en 4 pasos numerados
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";

export default function Process() {
  const { t } = useTranslation();
  // Obtenemos los pasos del JSON de traducciones como array.
  const steps = t("process.steps", { returnObjects: true });

  return (
    <section
      id="process"
      data-testid="process-section"
      className="bg-[var(--ink)] text-[var(--cream)] border-t border-[var(--border-ed)] py-20 lg:py-28"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <div className="text-[11px] tracking-[0.42em] text-[var(--cream)] mb-6 line-cream">
              {t("process.kicker")}
            </div>
            <h2 className="font-serif-ed text-[44px] lg:text-[60px] leading-[1] text-[var(--cream)]">
              {t("process.title")}
            </h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {Array.isArray(steps) &&
              steps.map((s, i) => (
                <div
                  key={s.n}
                  data-testid={`process-step-${i}`}
                  className="border-t border-[var(--border-ed)] pt-6"
                >
                  <div className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-3">
                    {s.n}
                  </div>
                  <div className="font-serif-ed text-[26px] mb-2 text-[var(--cream)]">
                    {s.t}
                  </div>
                  <p className="text-[14px] leading-[1.7] text-[#cbbf9c] max-w-[360px]">
                    {s.d}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
