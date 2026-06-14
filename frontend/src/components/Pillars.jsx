// =========================================================
// Pillars.jsx — Cinco pilares (Marca Personal destacada primero)
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";
import { User, BookOpen, Sparkles, Feather, Compass } from "lucide-react";

export default function Pillars() {
  const { t } = useTranslation();
  // Definimos cada pilar con su icono, claves de traducción y testid.
  const items = [
    { Icon: User,     t: t("pillars.p0Title"), d: t("pillars.p0Body"), id: "personal-brand", highlight: true },
    { Icon: BookOpen, t: t("pillars.p1Title"), d: t("pillars.p1Body"), id: "editorial" },
    { Icon: Sparkles, t: t("pillars.p2Title"), d: t("pillars.p2Body"), id: "branding" },
    { Icon: Feather,  t: t("pillars.p3Title"), d: t("pillars.p3Body"), id: "style"    },
    { Icon: Compass,  t: t("pillars.p4Title"), d: t("pillars.p4Body"), id: "explore"  },
  ];
  return (
    <section
      id="style"
      data-testid="pillars-section"
      className="bg-[var(--ink)] text-[var(--cream)] border-t border-[var(--border-ed)]"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {items.map(({ Icon, t: title, d, id, highlight }) => (
          <div
            key={id}
            data-testid={`pillar-${id}`}
            className={`flex flex-col items-start ${highlight ? "lg:border-l lg:border-[var(--gold)]/40 lg:pl-6" : ""}`}
          >
            <Icon className={`w-7 h-7 mb-6 ${highlight ? "text-[var(--gold)]" : "text-[var(--gold)]"}`} strokeWidth={highlight ? 1.4 : 1.2} />
            <div className={`text-[11px] tracking-[0.32em] mb-3 ${highlight ? "text-[var(--cream)]" : "text-[var(--gold)]"}`}>
              {title}
              {highlight && <span className="ml-2 text-[9px] tracking-[0.32em] text-[var(--gold)] align-middle">★</span>}
            </div>
            <p className="text-[13.5px] leading-[1.75] text-[#c8c1ad] max-w-[260px]">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
