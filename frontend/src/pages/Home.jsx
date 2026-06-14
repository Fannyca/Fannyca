// =========================================================
// Home.jsx — Página principal (composición galería de arte)
// =========================================================
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import About from "../components/About";
import Story from "../components/Story";
import StyleSection from "../components/StyleSection";    // Sección dedicada al estilo artístico
import Pillars from "../components/Pillars";
import Clients from "../components/Clients";
import Quote from "../components/Quote";
import Gallery from "../components/Gallery";
import Process from "../components/Process";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingChat from "../components/FloatingChat";
import CustomCursor from "../components/CustomCursor";
import SEO from "../components/SEO";
import { api } from "../lib/api";

export default function Home() {
  const [artworks, setArtworks] = useState([]);

  useEffect(() => {
    let cancel = false;
    (async () => {
      try {
        const { data } = await api.get("/artworks");
        if (!cancel) setArtworks(data);
      } catch (e) {
        console.error("Failed loading artworks", e);
      }
    })();
    return () => { cancel = true; };
  }, []);

  return (
    <div data-testid="home-page" className="film-grain vignette">
      <SEO path="/" />
      <CustomCursor />
      <Navbar />
      <Hero />            {/* 1. INICIO */}
      <Marquee />         {/* Cinta tipográfica decorativa */}
      <About />           {/* 2. SOBRE MÍ — intro */}
      <Story />           {/* 3. Conoce mi historia */}
      <Gallery artworks={artworks} />  {/* 4. TRABAJOS — con lightbox */}
      <StyleSection artworks={artworks} />  {/* Estilo artístico — caricatura geométrica */}
      <Marquee />         {/* Segundo paso de la cinta */}
      <Process />         {/* 5. PROCESO */}
      <Pillars />         {/* 6. ESTILO (servicios / pilares) */}
      <Quote />           {/* Cita destacada */}
      <Clients />         {/* Han confiado en mi trabajo */}
      <Contact />         {/* 7. CONTACTO */}
      <Footer />
      <FloatingChat />
    </div>
  );
}
