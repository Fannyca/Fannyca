// =========================================================
// Footer.jsx — Pie de página minimalista
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="bg-[var(--ink)] text-[var(--cream)] border-t border-white/10"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-serif-ed text-[var(--gold)] tracking-[0.18em] text-sm">MARTÍ RIBA</div>
        <div className="text-[11px] tracking-[0.32em] text-[#cbbf9c]">{t("footer.studio")}</div>
        <div className="text-[11px] tracking-[0.32em] text-[#cbbf9c]">© {year} · {t("footer.rights")}</div>
      </div>
    </footer>
  );
}
