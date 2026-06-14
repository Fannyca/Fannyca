// =========================================================
// Lightbox.jsx — Modal inmersivo para ver una obra en grande
// =========================================================
import React, { useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Lightbox({ items = [], index, onClose, onIndex }) {
  const isOpen = index !== null && index >= 0;
  const item = isOpen ? items[index] : null;

  // Navegación por teclado
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose, prev, next]);

  return (
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          data-testid="lightbox"
          className="fixed inset-0 z-[80] bg-[var(--ink)]/95 backdrop-blur-md flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Cerrar */}
          <button
            onClick={onClose}
            data-testid="lightbox-close"
            className="absolute top-6 right-6 text-[var(--cream)] hover:text-[var(--gold)] z-10"
            aria-label="Cerrar"
          >
            <X className="w-8 h-8" />
          </button>
          {/* Anteriores / siguientes */}
          <button onClick={(e) => { e.stopPropagation(); prev(); }} data-testid="lightbox-prev" className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--cream)] hover:text-[var(--gold)] z-10" aria-label="Anterior">
            <ChevronLeft className="w-10 h-10" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} data-testid="lightbox-next" className="absolute right-6 top-1/2 -translate-y-1/2 text-[var(--cream)] hover:text-[var(--gold)] z-10" aria-label="Siguiente">
            <ChevronRight className="w-10 h-10" />
          </button>

          {/* Contenido principal */}
          <motion.div
            key={item.id}
            className="grid grid-cols-1 lg:grid-cols-12 max-w-[1400px] w-full px-6 lg:px-12 gap-10 items-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: .35 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Imagen */}
            <div className="lg:col-span-8">
              <img
                src={item.image_url}
                alt={item.title}
                className="w-full max-h-[80vh] object-contain border border-[var(--border-ed)]"
              />
            </div>
            {/* Metadatos */}
            <aside className="lg:col-span-4 text-[var(--cream)]">
              <div className="text-[10px] tracking-[0.42em] text-[var(--gold)] uppercase mb-4">
                {item.category}
              </div>
              <h3 className="font-serif-ed text-[40px] leading-[1] mb-3">{item.title}</h3>
              {item.subject && <div className="text-[14px] text-[#cbbf9c] mb-6">{item.subject}</div>}
              {item.description && (
                <p className="text-[14px] leading-[1.7] text-[#a89e83] mb-6 border-t border-[var(--border-ed)] pt-6">
                  {item.description}
                </p>
              )}
              <div className="flex items-center gap-6 text-[11px] tracking-[0.32em] text-[#a89e83]">
                {item.year && <span>{item.year}</span>}
                <span>{index + 1} / {items.length}</span>
              </div>
            </aside>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
