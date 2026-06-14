// =========================================================
// Footer.jsx — Pie de página con redes sociales
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";
import SocialIcons from "./SocialIcons";          // Iconos de LinkedIn, Facebook, Instagram, TikTok, Behance

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="bg-[var(--ink)] text-[var(--cream)] border-t border-[var(--border-ed)]"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-serif-ed text-[var(--gold)] tracking-[0.18em] text-sm">MARTÍ RIBA</div>
        <SocialIcons />
        <div className="flex flex-col md:items-end items-center gap-1">
          <div className="text-[11px] tracking-[0.32em] text-[#cbbf9c]">{t("footer.studio")}</div>
          <div className="text-[11px] tracking-[0.32em] text-[#7a705a]">© {year} · {t("footer.rights")}</div>
        </div>
      </div>
    </footer>
  );
}
