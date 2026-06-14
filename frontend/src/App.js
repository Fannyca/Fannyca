// =========================================================
// App.js — Punto de entrada del frontend (router + i18n + auth + cookies + SEO)
// =========================================================
import React from "react";
import "./App.css";
import "./i18n";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";       // Proveedor de meta tags dinámicos
import { Toaster } from "sonner";
import { AuthProvider } from "./context/AuthContext";
import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import LegalPage from "./pages/LegalPage";
import CookieBanner from "./components/CookieBanner";

export default function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminDashboard />} />
              {/* Páginas legales (RGPD / LSSI-CE) */}
              <Route path="/privacidad" element={<LegalPage rootKey="privacyPolicy" />} />
              <Route path="/cookies"    element={<LegalPage rootKey="cookiesPolicy" />} />
              <Route path="/aviso-legal" element={<LegalPage rootKey="legalNotice" />} />
            </Routes>
            <CookieBanner />
          </BrowserRouter>
          <Toaster position="bottom-right" theme="dark" richColors />
        </AuthProvider>
      </div>
    </HelmetProvider>
  );
}
