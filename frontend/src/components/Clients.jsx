// =========================================================
// Clients.jsx — Logos textuales de editoriales que han confiado
// =========================================================
import React from "react";
import { useTranslation } from "react-i18next";

// Lista textual de clientes/editoriales (estilo logotipo serif).
const CLIENTS = [
  { name: "RBA",                  cls: "font-serif-ed text-[28px] font-bold" },
  { name: "Penguin Random House", cls: "font-serif-ed italic text-[18px]" },
  { name: "planeta",              cls: "font-sans-ed lowercase tracking-tight text-[24px]" },
  { name: "Círculo de Lectores",  cls: "font-serif-ed text-[18px]" },
  { name: "ESIC",                 cls: "font-sans-ed tracking-[0.05em] text-[24px] font-extrabold" },
  { name: "SANTILLANA",           cls: "font-sans-ed tracking-[0.08em] text-[20px] font-bold" },
  { name: "ANAYA",                cls: "font-sans-ed tracking-[0.25em] text-[20px] font-light" },
];

export default function Clients() {
  const { t } = useTranslation();
  return (
    <section
      data-testid="clients-section"
      className="bg-[var(--ink)] text-[var(--cream)] py-16 lg:py-20 border-t border-[var(--border-ed)]"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="text-[11px] tracking-[0.42em] text-[var(--cream)] mb-12 line-cream">
          {t("clients.kicker")}
        </div>
        <div className="flex flex-wrap items-center gap-x-14 gap-y-8 text-[var(--cream)]">
          {CLIENTS.map((c) => (
            <span key={c.name} className={c.cls} data-testid={`client-${c.name}`}>
              {c.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
