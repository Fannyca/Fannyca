// =========================================================
// i18n.js — Configuración multidioma (ES / EN / CAT)
// =========================================================
import i18n from "i18next";                                 // Núcleo i18next
import { initReactI18next } from "react-i18next";          // Bindings para React
import LanguageDetector from "i18next-browser-languagedetector"; // Detecta el idioma del navegador

import es from "./locales/es.json";                        // Traducciones en español
import en from "./locales/en.json";                        // Traducciones en inglés
import ca from "./locales/ca.json";                        // Traducciones en catalán

// Inicialización de i18next con detector y backend de recursos en memoria.
i18n
  .use(LanguageDetector)                                   // 1) Detecta el idioma del navegador
  .use(initReactI18next)                                   // 2) Conecta con React
  .init({
    resources: {                                           // Diccionarios cargados estáticamente
      es: { translation: es },
      en: { translation: en },
      ca: { translation: ca },
    },
    fallbackLng: "es",                                     // Idioma por defecto si no se detecta
    supportedLngs: ["es", "en", "ca"],                     // Idiomas soportados
    interpolation: { escapeValue: false },                 // React ya escapa el contenido
    detection: {                                           // Configuración del detector
      order: ["localStorage", "navigator"],                // Primero localStorage, luego navegador
      caches: ["localStorage"],                            // Guarda la preferencia en localStorage
    },
  });

export default i18n;                                       // Exportamos la instancia ya inicializada
