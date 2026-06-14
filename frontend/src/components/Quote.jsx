// =========================================================
// Quote.jsx — Cita destacada sobre foto del artista trabajando
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";
import { Quote as QuoteIcon } from "lucide-react";

export default function Quote() {
  const { t } = useTranslation();
  return (
    <section
      data-testid="quote-section"
      className="relative bg-[var(--ink)] text-[var(--cream)] min-h-[420px] overflow-hidden"
    >
      {/* Imagen de fondo del artista en su estudio */}
      <img
        src="https://images.unsplash.com/photo-1765029582791-7daa2b796431?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxhcnRpc3QlMjBkcmF3aW5nJTIwc3R1ZGlvJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwwfHx8fDE3ODE0MDU0Mzh8MA&ixlib=rb-4.1.0&q=85"
        alt="Martí Riba dibujando en su estudio"
        className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale"
      />
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-6">
          <QuoteIcon className="w-10 h-10 text-[var(--gold)] mb-6" strokeWidth={1.2} />
          <p className="quote-block">
            {t("quote.text")}
          </p>
          <div className="mt-6 text-[12px] tracking-[0.32em] text-[var(--gold)]">
            {t("quote.author")}
          </div>
        </div>
      </div>
    </section>
  );
}
