// =========================================================
// SEO.jsx — Meta tags dinámicos (multidioma + ubicación)
// =========================================================
import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const META = {
  es: {
    title: "Martí Riba · Marca personal e ilustración editorial en Querétaro (México)",
    description: "Especialista en marca personal e ilustrador editorial. Estudio en Querétaro, México · Originario de Barcelona. Construyo la identidad visual de profesionales que quieren destacar y creo caricaturas geométricas, retratos a tinta y branding para marcas.",
    keywords: "marca personal, personal branding México, branding personal Querétaro, ilustrador Querétaro, ilustrador Barcelona, ilustración editorial, caricaturas geométricas, retrato a tinta, branding visual, Martí Riba",
    locale: "es_MX",
    lang: "es",
  },
  ca: {
    title: "Martí Riba · Marca personal i il·lustració editorial a Querétaro (Mèxic)",
    description: "Especialista en marca personal i il·lustració editorial. Estudi a Querétaro, Mèxic · Originari de Barcelona. Construeixo la identitat visual de professionals que volen destacar i creo caricatures geomètriques, retrats a tinta i branding per a marques.",
    keywords: "marca personal, personal branding, il·lustrador Mèxic, il·lustrador Barcelona, il·lustració editorial, caricatures geomètriques, retrat a tinta, branding, Martí Riba",
    locale: "ca_ES",
    lang: "ca",
  },
  en: {
    title: "Martí Riba · Personal branding & editorial illustration in Querétaro (Mexico)",
    description: "Personal branding specialist and editorial illustrator based in Querétaro, Mexico. Originally from Barcelona. I build the visual identity of professionals who want to stand out and create geometric caricatures, ink portraits and brand illustration.",
    keywords: "personal branding, personal branding Mexico, illustrator Queretaro, illustrator Mexico, illustrator Barcelona, editorial illustration, geometric caricature, ink portrait, visual branding, Martí Riba",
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
