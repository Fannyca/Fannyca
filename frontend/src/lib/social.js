// =========================================================
// social.js — Configuración centralizada de redes y mensajería
// =========================================================
// El usuario sustituye estos valores por los reales cuando los tenga.
export const SOCIAL_CONFIG = {
  // Mensajería flotante (botones laterales)
  whatsapp: {
    // Formato internacional sin '+' ni espacios, p.ej. 34600123456
    phone: "34600000000",
    message: "Hola Martí, me gustaría hablar sobre un proyecto.",
  },
  telegram: {
    // Username sin '@' o un enlace https://t.me/<algo>
    username: "martiriba",
  },

  // Redes sociales (footer)
  linkedin:  "https://www.linkedin.com/in/martiriba",
  facebook:  "https://www.facebook.com/martiriba",
  tiktok:    "https://www.tiktok.com/@martiriba",
  instagram: "https://www.instagram.com/martiriba",
  behance:   "https://www.behance.net/martiriba",
};

// Construye el enlace de WhatsApp con texto prerellenado.
export const waLink = ({ phone, message }) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

// Construye el enlace de Telegram.
export const tgLink = ({ username }) => `https://t.me/${username}`;
