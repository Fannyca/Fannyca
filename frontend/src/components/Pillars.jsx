// =========================================================
// Pillars.jsx — Cuatro pilares con iconos dorados (estilo)
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";
import { BookOpen, Sparkles, Feather, Compass } from "lucide-react";  // Iconos lucide

export default function Pillars() {
  const { t } = useTranslation();
  // Definimos cada pilar: icono, claves de traducción, testid
  const items = [
    { Icon: BookOpen, t: t("pillars.p1Title"), d: t("pillars.p1Body"), id: "editorial" },
    { Icon: Sparkles, t: t("pillars.p2Title"), d: t("pillars.p2Body"), id: "branding" },
    { Icon: Feather,  t: t("pillars.p3Title"), d: t("pillars.p3Body"), id: "style"    },
    { Icon: Compass,  t: t("pillars.p4Title"), d: t("pillars.p4Body"), id: "explore"  },
  ];
  return (
    <section
      id="style"
      data-testid="pillars-section"
      className="bg-[var(--ink)] text-[var(--cream)]"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 pb-20 lg:pb-28 -mt-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/10 pt-12">
        {items.map(({ Icon, t: title, d, id }) => (
          <div key={id} data-testid={`pillar-${id}`} className="flex flex-col items-start">
            <Icon className="w-7 h-7 text-[var(--gold)] mb-6" strokeWidth={1.2} />
            <div className="text-[11px] tracking-[0.32em] text-[var(--gold)] mb-3">{title}</div>
            <p className="text-[13.5px] leading-[1.75] text-[#c8c1ad] max-w-[260px]">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
