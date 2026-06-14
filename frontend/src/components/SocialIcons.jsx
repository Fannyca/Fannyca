// =========================================================
// SocialIcons.jsx — Iconos de redes para el footer
// =========================================================
import React from "react";
import { Linkedin, Facebook, Instagram } from "lucide-react";  // Iconos disponibles en lucide
import { SOCIAL_CONFIG } from "../lib/social";

// Icono inline para TikTok (lucide no lo trae).
const TikTokIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V9a8.16 8.16 0 0 0 4.77 1.52V7.05a4.85 4.85 0 0 1-1.84-.36z"/>
  </svg>
);
// Icono inline para Behance.
const BehanceIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
  </svg>
);

const SIZE = "w-5 h-5";

export default function SocialIcons() {
  const items = [
    { href: SOCIAL_CONFIG.linkedin,  label: "LinkedIn",  Icon: (p) => <Linkedin {...p} strokeWidth={1.4} /> },
    { href: SOCIAL_CONFIG.facebook,  label: "Facebook",  Icon: (p) => <Facebook {...p} strokeWidth={1.4} /> },
    { href: SOCIAL_CONFIG.instagram, label: "Instagram", Icon: (p) => <Instagram {...p} strokeWidth={1.4} /> },
    { href: SOCIAL_CONFIG.tiktok,    label: "TikTok",    Icon: TikTokIcon },
    { href: SOCIAL_CONFIG.behance,   label: "Behance",   Icon: BehanceIcon },
  ];
  return (
    <div className="flex items-center gap-4" data-testid="social-icons">
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          data-testid={`social-${label.toLowerCase()}`}
          className="text-[var(--cream)] hover:text-[var(--gold)] transition-colors"
        >
          <Icon className={SIZE} />
        </a>
      ))}
    </div>
  );
}
