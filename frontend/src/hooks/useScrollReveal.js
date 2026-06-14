// =========================================================
// useScrollReveal.js — Activa animaciones reveal al entrar en viewport
// =========================================================
import { useEffect } from "react";

/**
 * @param {Array} deps — dependencias (vuelve a observar cuando cambian).
 */
export default function useScrollReveal(deps = []) {
  useEffect(() => {
    // Pequeño delay para que las obras renderizadas async ya estén en el DOM.
    const t = setTimeout(() => {
      const els = document.querySelectorAll(".reveal:not(.in-view)");
      if (els.length === 0) return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in-view");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
      );
      els.forEach((el) => io.observe(el));
      // Failsafe: si pasados 3s alguna sigue oculta, márcala in-view.
      setTimeout(() => {
        document.querySelectorAll(".reveal:not(.in-view)").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight) el.classList.add("in-view");
        });
      }, 1200);
    }, 50);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
