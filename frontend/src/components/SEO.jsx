// =========================================================
// SEO.jsx — Meta tags dinámicos (multidioma + ubicación)
// =========================================================
import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const META = {
  es: {
    title: "Martí Riba · Ilustrador editorial en Querétaro (México) — Originario de Barcelona",
    description: "Ilustrador editorial con estudio en Querétaro, México. Originario de Barcelona. Caricaturas geométricas, ilustración para libros, revistas, marcas y retratos a tinta. Encargos en México, España y Europa.",
    keywords: "ilustrador Querétaro, ilustrador México, ilustrador Barcelona, ilustración editorial, caricaturas geométricas, retrato a tinta, branding visual, Martí Riba, ilustrador en España, illustrator Mexico",
    locale: "es_MX",
    lang: "es",
  },
  ca: {
    title: "Martí Riba · Il·lustrador editorial a Querétaro (Mèxic) — Originari de Barcelona",
    description: "Il·lustrador editorial amb estudi a Querétaro, Mèxic. Originari de Barcelona. Caricatures geomètriques, il·lustració per a llibres, revistes, marques i retrats a tinta. Encàrrecs a Mèxic, Espanya i Europa.",
    keywords: "il·lustrador Mèxic, il·lustrador Barcelona, il·lustració editorial, caricatures geomètriques, retrat a tinta, branding, Martí Riba",
    locale: "ca_ES",
    lang: "ca",
  },
  en: {
    title: "Martí Riba · Editorial illustrator in Querétaro (Mexico) — From Barcelona",
    description: "Editorial illustrator based in Querétaro, Mexico. Originally from Barcelona. Geometric caricatures, illustration for books, magazines and brands, ink portraits. Commissions across Mexico, Spain and Europe.",
    keywords: "illustrator Queretaro, illustrator Mexico, illustrator Barcelona, editorial illustration, geometric caricature, ink portrait, visual branding, Martí Riba",
    locale: "en_US",
    lang: "en",
  },
};

export default function SEO({ pageTitle, pageDescription, path = "/" }) {
  const { i18n } = useTranslation();
  const lang = (i18n.language || "es").slice(0, 2);
  const m = META[lang] || META.es;
  const title = pageTitle ? `${pageTitle} · Martí Riba` : m.title;
  const description = pageDescription || m.description;
  const url = `https://martiriba.com${path}`;

  return (
    <Helmet>
      <html lang={m.lang} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={m.keywords} />
      <link rel="canonical" href={url} />

      {/* Hreflang */}
      <link rel="alternate" hrefLang="es" href="https://martiriba.com/" />
      <link rel="alternate" hrefLang="ca" href="https://martiriba.com/" />
      <link rel="alternate" hrefLang="en" href="https://martiriba.com/" />
      <link rel="alternate" hrefLang="x-default" href="https://martiriba.com/" />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content={m.locale} />
      <meta property="og:url" content={url} />

      {/* Twitter */}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
