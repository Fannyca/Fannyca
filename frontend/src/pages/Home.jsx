// =========================================================
// Home.jsx — Página principal compuesta por todas las secciones
// =========================================================
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Story from "../components/Story";                 // Sección "Conoce mi historia"
import Pillars from "../components/Pillars";
import Clients from "../components/Clients";
import Quote from "../components/Quote";
import Gallery from "../components/Gallery";
import Process from "../components/Process";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingChat from "../components/FloatingChat";   // Botones flotantes WhatsApp + Telegram
import { api } from "../lib/api";

export default function Home() {
  // Estado con la lista de obras (cargada desde /api/artworks)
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
    <div data-testid="home-page">
      <Navbar />
      <Hero />            {/* 1. INICIO */}
      <About />           {/* 2. SOBRE MÍ — intro */}
      <Story />           {/* 3. Conoce mi historia (bio del artista) */}
      <Gallery artworks={artworks} />  {/* 4. TRABAJOS */}
      <Process />         {/* 5. PROCESO */}
      <Pillars />         {/* 6. ESTILO (cuatro pilares) */}
      <Quote />           {/* 7. Cita destacada (break visual) */}
      <Clients />         {/* 8. Han confiado en mi trabajo (prueba social) */}
      <Contact />         {/* 9. CONTACTO */}
      <Footer />
      <FloatingChat />
    </div>
  );
}
