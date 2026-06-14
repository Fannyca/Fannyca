// =========================================================
// Footer.jsx — Pie con redes sociales + enlaces legales
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="bg-[var(--ink)] text-[var(--cream)] border-t border-[var(--border-ed)]"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Marca */}
        <div className="font-serif-ed text-[var(--gold)] tracking-[0.18em] text-sm md:text-left text-center">
          MARTÍ RIBA
        </div>
        {/* Redes */}
        <div className="flex justify-center"><SocialIcons /></div>
        {/* Estudio */}
        <div className="flex flex-col md:items-end items-center gap-1">
          <div className="text-[11px] tracking-[0.32em] text-[#cbbf9c]">{t("footer.studio")}</div>
          <div className="text-[11px] tracking-[0.32em] text-[#7a705a]">© {year} · {t("footer.rights")}</div>
        </div>
      </div>

      {/* Línea legal */}
      <div className="border-t border-[var(--border-ed)]">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.28em] text-[#a89e83]">
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-start">
            <Link to="/privacidad"  data-testid="footer-privacy"  className="hover:text-[var(--gold)]">{t("footer.privacy")}</Link>
            <Link to="/cookies"     data-testid="footer-cookies"  className="hover:text-[var(--gold)]">{t("footer.cookies")}</Link>
            <Link to="/aviso-legal" data-testid="footer-legal"    className="hover:text-[var(--gold)]">{t("footer.legal")}</Link>
          </div>
          <div className="text-[#7a705a]">RGPD · LSSI-CE</div>
        </div>
      </div>
    </footer>
  );
}
