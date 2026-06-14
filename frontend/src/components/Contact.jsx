// =========================================================
// Contact.jsx — Formulario funcional que persiste en MongoDB
// =========================================================
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { api, formatApiErrorDetail } from "../lib/api";    // Cliente axios + helper de errores
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";                            // Toast minimalista de shadcn

export default function Contact() {
  const { t } = useTranslation();
  // Estado local del formulario y bandera de envío
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  // Maneja cambios en cualquier input usando el atributo name
  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Envío del formulario al endpoint público /api/contact
  const onSubmit = async (e) => {
    e.preventDefault();                                    // Evitamos recarga
    setLoading(true);
    try {
      await api.post("/contact", form);                    // POST con axios
      toast.success(t("contact.success"));                 // Notificación de éxito
      setForm({ name: "", email: "", subject: "", message: "" });  // Reset
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || t("contact.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="bg-[var(--ink)] text-[var(--cream)] py-20 lg:py-28"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-6 line-gold">
            {t("contact.kicker")}
          </div>
          <h2 className="font-serif-ed text-[44px] lg:text-[60px] leading-[1] mb-6">
            {t("contact.title")}
          </h2>
          <p className="text-[14.5px] leading-[1.7] text-[#cbbf9c] max-w-[420px]">
            {t("contact.subtitle")}
          </p>
        </div>
        <form
          onSubmit={onSubmit}
          data-testid="contact-form"
          className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
        >
          <div>
            <label className="text-[11px] tracking-[0.32em] text-[var(--gold)]" htmlFor="c-name">{t("contact.name")}</label>
            <input
              id="c-name" name="name" required value={form.name} onChange={onChange}
              data-testid="contact-name"
              className="input-ed-dark"
              placeholder=""
            />
          </div>
          <div>
            <label className="text-[11px] tracking-[0.32em] text-[var(--gold)]" htmlFor="c-email">{t("contact.email")}</label>
            <input
              id="c-email" type="email" name="email" required value={form.email} onChange={onChange}
              data-testid="contact-email"
              className="input-ed-dark"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-[11px] tracking-[0.32em] text-[var(--gold)]" htmlFor="c-subject">{t("contact.subject")}</label>
            <input
              id="c-subject" name="subject" value={form.subject} onChange={onChange}
              data-testid="contact-subject"
              className="input-ed-dark"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-[11px] tracking-[0.32em] text-[var(--gold)]" htmlFor="c-message">{t("contact.message")}</label>
            <textarea
              id="c-message" name="message" required value={form.message} onChange={onChange}
              data-testid="contact-message"
              rows={5}
              className="input-ed-dark resize-none"
            />
          </div>
          <div className="md:col-span-2 mt-2">
            <button
              type="submit"
              disabled={loading}
              data-testid="contact-submit"
              className="btn-ink disabled:opacity-50"
            >
              <span>{loading ? "..." : t("contact.send")}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
