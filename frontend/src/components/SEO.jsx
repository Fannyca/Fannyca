// =========================================================
// SEO.jsx — Componente para meta tags dinámicos (multidioma)
// =========================================================
import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

// Mapa de etiquetas título/descripción por idioma.
const META = {
  es: {
    title: "Martí Riba · Ilustrador editorial en Barcelona",
    description: "Ilustrador editorial en Barcelona. Caricaturas geométricas, ilustración para libros, revistas, marcas y retratos a tinta. Encargos en España y Europa.",
    keywords: "ilustrador, ilustrador Barcelona, ilustración editorial, caricaturas geométricas, retrato a tinta, branding visual, Martí Riba, ilustrador en España",
    locale: "es_ES",
    lang: "es",
  },
  ca: {
    title: "Martí Riba · Il·lustrador editorial a Barcelona",
    description: "Il·lustrador editorial a Barcelona. Caricatures geomètriques, il·lustració per a llibres, revistes, marques i retrats a tinta. Encàrrecs a Catalunya, Espanya i Europa.",
    keywords: "il·lustrador, il·lustrador Barcelona, il·lustració editorial, caricatures geomètriques, retrat a tinta, branding, Martí Riba",
    locale: "ca_ES",
    lang: "ca",
  },
  en: {
    title: "Martí Riba · Editorial illustrator in Barcelona",
    description: "Editorial illustrator based in Barcelona. Geometric caricatures, illustration for books, magazines and brands, ink portraits. Commissions across Spain and Europe.",
    keywords: "illustrator, illustrator Barcelona, editorial illustration, geometric caricature, ink portrait, visual branding, Martí Riba",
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
      {/* Idioma activo */}
      <html lang={m.lang} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={m.keywords} />
      <link rel="canonical" href={url} />

      {/* Hreflang explícito por idioma */}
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
