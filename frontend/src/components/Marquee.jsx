// =========================================================
// Marquee.jsx — Texto que se desplaza infinito (estilo galería)
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";

export default function Marquee() {
  const { t } = useTranslation();
  // 8 palabras clave separadas por un círculo dorado.
  const items = [
    t("nav.works"),
    "EDITORIAL",
    t("pillars.p2Title"),
    "INK & SOUL",
    t("pillars.p4Title"),
    "BARCELONA",
    "PORTRAIT",
    "STORYTELLING",
  ];
  // Duplicamos los elementos para conseguir el loop continuo.
  const loop = [...items, ...items];
  return (
    <div
      data-testid="marquee"
      className="bg-[var(--ink)] border-y border-[var(--border-ed)] py-6 overflow-hidden"
    >
      <div className="marquee-track flex gap-12 whitespace-nowrap will-change-transform">
        {loop.map((w, i) => (
          <span
            key={i}
            className="font-serif-ed text-[40px] sm:text-[56px] italic text-[var(--cream)] tracking-[-0.02em]"
          >
            {w}
            <span className="mx-12 text-[var(--gold)] inline-block">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
