// =========================================================
// App.js — Punto de entrada del frontend (router + i18n + auth)
// =========================================================
import React from "react";
import "./App.css";
import "./i18n";                                            // Inicializa traducciones (efecto secundario)
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";                          // Toaster global para notificaciones
import { AuthProvider } from "./context/AuthContext";      // Proveedor de autenticación
import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  return (
    <div className="App">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="bottom-right" theme="light" richColors />
      </AuthProvider>
    </div>
  );
}
