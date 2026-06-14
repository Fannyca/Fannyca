// =========================================================
// About.jsx — Sección "Sobre mí" (sin imagen duplicada)
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

export default function About() {
  const { t } = useTranslation();
  return (
    <section
      id="about"
      data-testid="about-section"
      className="bg-[var(--ink)] text-[var(--cream)] border-t border-[var(--border-ed)]"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div
          data-testid="about-kicker"
          className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-10 line-gold"
        >
          {t("about.kicker")}
        </div>
        <h2
          data-testid="about-title"
          className="font-serif-ed text-[44px] sm:text-[56px] lg:text-[72px] leading-[1.05] tracking-[-0.01em] max-w-[1000px]"
        >
          <span className="block">{t("about.titleA")}</span>
          <span className="block">{t("about.titleB")}</span>
          <span className="block italic">{t("about.titleC")}</span>
        </h2>
        <p className="mt-10 text-[16px] leading-[1.8] text-[#cbbf9c] max-w-[620px]">
          {t("about.body")}
        </p>
        <a
          href="#story"
          data-testid="about-cta"
          className="mt-12 inline-flex items-center gap-4 border border-[var(--gold)]/60 hover:border-[var(--gold)] px-6 py-4 text-[11px] tracking-[0.32em] text-[var(--cream)] transition-colors w-fit"
        >
          <span>{t("about.cta")}</span>
          <ArrowRight className="w-4 h-4 text-[var(--gold)]" />
        </a>
      </div>
    </section>
  );
}
