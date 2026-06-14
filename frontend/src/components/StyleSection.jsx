// =========================================================
// StyleSection.jsx — Define el estilo artístico (caricatura geométrica)
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";
import { Hexagon, Eye, Droplet, Layers } from "lucide-react";

export default function StyleSection({ artworks = [] }) {
  const { t } = useTranslation();
  // 4 atributos clave del estilo (icono + clave de traducción)
  const traits = [
    { Icon: Hexagon, key: "trait1" },
    { Icon: Eye,     key: "trait2" },
    { Icon: Droplet, key: "trait3" },
    { Icon: Layers,  key: "trait4" },
  ];
  // Usamos hasta 3 obras como muestra visual del estilo
  const samples = artworks.slice(0, 3);

  return (
    <section
      id="style-art"
      data-testid="style-section"
      className="bg-[var(--ink)] text-[var(--cream)] border-t border-[var(--border-ed)] py-24 lg:py-32"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Columna texto */}
        <div className="lg:col-span-6">
          <div className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-6 line-gold">
            {t("artStyle.kicker")}
          </div>
          <h2 className="font-serif-ed text-[48px] lg:text-[72px] leading-[0.95] tracking-[-0.02em] mb-6">
            <span className="block">{t("artStyle.titleA")}</span>
            <span className="block italic text-[var(--gold)]">{t("artStyle.titleB")}</span>
          </h2>
          <p className="text-[15.5px] leading-[1.8] text-[#cbbf9c] max-w-[520px] text-justify mb-10">
            {t("artStyle.body")}
          </p>

          {/* 4 atributos en cuadrícula */}
          <div className="grid grid-cols-2 gap-6">
            {traits.map(({ Icon, key }) => (
              <div key={key} data-testid={`art-trait-${key}`} className="border-t border-[var(--border-ed)] pt-4">
                <Icon className="w-6 h-6 text-[var(--gold)] mb-3" strokeWidth={1.2} />
                <div className="font-serif-ed text-[18px] text-[var(--cream)] mb-1">
                  {t(`artStyle.${key}.title`)}
                </div>
                <p className="text-[12.5px] leading-[1.6] text-[#a89e83]">
                  {t(`artStyle.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Columna visual — muestras del estilo */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-3 lg:gap-4 self-stretch">
          {samples[0] && (
            <div className="row-span-2 overflow-hidden bg-[var(--ink-soft)] flex items-center justify-center p-3">
              <img src={samples[0].image_url} alt={samples[0].title} className="max-w-full max-h-full object-contain" />
            </div>
          )}
          {samples[1] && (
            <div className="overflow-hidden bg-[var(--ink-soft)] aspect-[4/3] flex items-center justify-center p-3">
              <img src={samples[1].image_url} alt={samples[1].title} className="max-w-full max-h-full object-contain" />
            </div>
          )}
          {samples[2] && (
            <div className="overflow-hidden bg-[var(--ink-soft)] aspect-[4/3] flex items-center justify-center p-3">
              <img src={samples[2].image_url} alt={samples[2].title} className="max-w-full max-h-full object-contain" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
