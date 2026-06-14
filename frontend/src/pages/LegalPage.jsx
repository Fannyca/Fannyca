// =========================================================
// LegalPage.jsx — Plantilla común para páginas legales
// =========================================================
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";

/**
 * Renderiza una página legal a partir de su clave de traducción raíz.
 * Las traducciones deben contener: title, updated, intro, sections[{h, p}].
 */
export default function LegalPage({ rootKey }) {
  const { t } = useTranslation();
  useEffect(() => { window.scrollTo(0, 0); }, [rootKey]);

  const sections = t(`${rootKey}.sections`, { returnObjects: true });
  // Mapeo de path SEO por clave
  const pathMap = { privacyPolicy: "/privacidad", cookiesPolicy: "/cookies", legalNotice: "/aviso-legal" };
  return (
    <div className="bg-[var(--ink)] text-[var(--cream)] min-h-screen">
      <SEO pageTitle={t(`${rootKey}.title`)} pageDescription={t(`${rootKey}.intro`)} path={pathMap[rootKey] || "/"} />
      <Navbar />
      <article className="max-w-[900px] mx-auto px-6 lg:px-12 pt-[140px] pb-24">
        <Link to="/" className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] text-[var(--gold)] hover:text-[var(--cream)] mb-12">
          <ArrowLeft className="w-4 h-4" /> {t("legal.back")}
        </Link>

        <h1 className="font-serif-ed text-[44px] lg:text-[60px] leading-[1.05] tracking-[-0.01em] mb-6">
          {t(`${rootKey}.title`)}
        </h1>
        <div className="text-[12px] tracking-[0.28em] text-[#a89e83] mb-10">
          {t("legal.updated")}: {t(`${rootKey}.updated`)}
        </div>
        <p className="text-[15.5px] leading-[1.8] text-[#cbbf9c] mb-12">
          {t(`${rootKey}.intro`)}
        </p>

        {Array.isArray(sections) &&
          sections.map((s, i) => (
            <section key={i} className="mb-10">
              <h2 className="font-serif-ed text-[26px] text-[var(--cream)] mb-3">{s.h}</h2>
              <p className="text-[14.5px] leading-[1.8] text-[#cbbf9c] whitespace-pre-line">{s.p}</p>
            </section>
          ))}
      </article>
      <Footer />
    </div>
  );
}
