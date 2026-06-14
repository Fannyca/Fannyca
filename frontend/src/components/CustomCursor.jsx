// =========================================================
// CustomCursor.jsx — Cursor circular dorado que crece en hover
// =========================================================
import React, { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);     // Punto pequeño (centro)
  const ringRef = useRef(null);    // Anillo grande (sigue con lag)

  useEffect(() => {
    let mouseX = -100, mouseY = -100;             // Posición del ratón
    let ringX = -100, ringY = -100;               // Posición interpolada del anillo
    let raf = 0;

    // Mover los elementos en cada frame con un pequeño easing (delay).
    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (dotRef.current)  dotRef.current.style.transform  = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Listeners
    const onMove = (e) => { mouseX = e.clientX; mouseY = e.clientY; };
    const onOver = (e) => {
      const t = e.target.closest("a,button,[data-cursor-hover],input,textarea,label");
      ringRef.current?.classList.toggle("cursor-grow", !!t);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef}  className="custom-cursor-dot"  aria-hidden="true" />
    </>
  );
}
