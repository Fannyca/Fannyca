// =========================================================
// FloatingChat.jsx — Botones flotantes WhatsApp + Telegram
// =========================================================
import React from "react";
import { SOCIAL_CONFIG, waLink, tgLink } from "../lib/social";

// Iconos SVG inline para no depender de lucide (que no trae logos de marca).
const WhatsAppIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004c-1.97 0-3.903-.53-5.586-1.534l-.4-.238-4.155 1.09 1.108-4.054-.262-.416A9.86 9.86 0 0 1 2.15 11.79c.001-5.451 4.434-9.884 9.886-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.886 9.884zM20.52 3.449C18.24 1.245 15.24.001 12.045 0 5.46 0 .104 5.335.101 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.652a11.882 11.882 0 0 0 5.71 1.447h.005c6.585 0 11.945-5.335 11.948-11.892 0-3.178-1.255-6.165-3.474-8.413z"/>
  </svg>
);
const TelegramIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);

export default function FloatingChat() {
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3" data-testid="floating-chat">
      {/* WhatsApp */}
      <a
        href={waLink(SOCIAL_CONFIG.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Martí Riba"
        data-testid="floating-whatsapp"
        className="group flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform"
      >
        <WhatsAppIcon className="w-7 h-7" />
        <span className="absolute right-16 px-3 py-1 text-[11px] tracking-[0.24em] uppercase bg-[var(--ink-soft)] text-[var(--cream)] border border-[var(--border-ed)] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all whitespace-nowrap">
          WhatsApp
        </span>
      </a>

      {/* Telegram */}
      <a
        href={tgLink(SOCIAL_CONFIG.telegram)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram Martí Riba"
        data-testid="floating-telegram"
        className="group flex items-center justify-center w-14 h-14 rounded-full bg-[#229ED9] text-white shadow-lg hover:scale-110 transition-transform"
      >
        <TelegramIcon className="w-7 h-7" />
        <span className="absolute right-16 px-3 py-1 text-[11px] tracking-[0.24em] uppercase bg-[var(--ink-soft)] text-[var(--cream)] border border-[var(--border-ed)] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all whitespace-nowrap">
          Telegram
        </span>
      </a>
    </div>
  );
}
