// =========================================================
// Contact.jsx — Formulario de contacto premium
// =========================================================
// Layout dual: a la izquierda info de contacto + WhatsApp/Telegram + redes;
// a la derecha el formulario con tipo de proyecto, presupuesto, validación,
// estado loading y pantalla de éxito.
// =========================================================
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { api, formatApiErrorDetail } from "../lib/api";
import { ArrowRight, Mail, MapPin, Clock, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { SOCIAL_CONFIG, waLink, tgLink } from "../lib/social";
import SocialIcons from "./SocialIcons";

// Estado inicial del formulario
const EMPTY = { name: "", email: "", phone: "", project_type: "", budget: "", subject: "", message: "" };

export default function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState(EMPTY);                 // Datos del formulario
  const [loading, setLoading] = useState(false);           // Estado de envío
  const [sent, setSent] = useState(false);                 // Pantalla de éxito
  const [errors, setErrors] = useState({});                // Errores por campo
  const [consent, setConsent] = useState(false);           // Checkbox política de privacidad

  // Cambia un campo del formulario
  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: null }));   // Limpia error al editar
  };

  // Validación mínima del lado cliente
  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = true;
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = true;
    if (form.message.trim().length < 10) er.message = true;
    if (!consent) er.consent = true;                       // RGPD: requiere consentimiento explícito
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  // Envío al backend
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post("/contact", form);
      setSent(true);                                       // Mostramos pantalla de éxito
      toast.success(t("contact.success"));
      setForm(EMPTY);
      setConsent(false);                                   // Reset consentimiento
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || t("contact.error"));
    } finally {
      setLoading(false);
    }
  };

  // Listas dinámicas desde i18n
  const types = t("contact.types", { returnObjects: true });
  const budgets = t("contact.budgets", { returnObjects: true });

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="bg-[var(--ink)] text-[var(--cream)] border-t border-[var(--border-ed)] py-20 lg:py-28"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* ============ Columna izquierda: información ============ */}
        <aside className="lg:col-span-5">
          <div className="text-[11px] tracking-[0.42em] text-[var(--gold)] mb-6 line-gold">
            {t("contact.kicker")}
          </div>
          <h2 className="font-serif-ed text-[44px] lg:text-[60px] leading-[1] mb-6">
            {t("contact.title")}
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#cbbf9c] max-w-[420px] mb-10">
            {t("contact.subtitle")}
          </p>

          {/* Bloque de datos del estudio */}
          <div className="space-y-5 border-t border-[var(--border-ed)] pt-8">
            <div className="font-serif-ed text-[20px] text-[var(--cream)]">
              {t("contact.infoTitle")}
            </div>
            <div className="flex items-center gap-3 text-[14px] text-[#cbbf9c]">
              <MapPin className="w-4 h-4 text-[var(--gold)]" /> {t("contact.infoLocation")}
            </div>
            <a
              href={`mailto:${t("contact.infoEmail")}`}
              className="flex items-center gap-3 text-[14px] text-[#cbbf9c] hover:text-[var(--gold)]"
              data-testid="contact-email-link"
            >
              <Mail className="w-4 h-4 text-[var(--gold)]" /> {t("contact.infoEmail")}
            </a>
            <div className="flex items-center gap-3 text-[14px] text-[#cbbf9c]">
              <Clock className="w-4 h-4 text-[var(--gold)]" /> {t("contact.infoHours")}
            </div>
          </div>

          {/* Atajos de mensajería */}
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={waLink(SOCIAL_CONFIG.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-whatsapp"
              className="inline-flex items-center gap-2 px-4 py-3 text-[11px] tracking-[0.28em] border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white transition"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
              WhatsApp
            </a>
            <a
              href={tgLink(SOCIAL_CONFIG.telegram)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-telegram"
              className="inline-flex items-center gap-2 px-4 py-3 text-[11px] tracking-[0.28em] border border-[#229ED9]/40 text-[#229ED9] hover:bg-[#229ED9] hover:text-white transition"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
              Telegram
            </a>
          </div>

          <div className="mt-10 pt-8 border-t border-[var(--border-ed)]">
            <SocialIcons />
          </div>
        </aside>

        {/* ============ Columna derecha: formulario o éxito ============ */}
        <div className="lg:col-span-7">
          {sent ? (
            // -------- Pantalla de éxito --------
            <div
              data-testid="contact-success"
              className="bg-[var(--ink-soft)] border border-[var(--gold)]/40 p-10 lg:p-14 flex flex-col items-center text-center min-h-[420px] justify-center animate-fade-up"
            >
              <CheckCircle2 className="w-14 h-14 text-[var(--gold)] mb-6" strokeWidth={1} />
              <div className="font-serif-ed text-[32px] mb-3">{t("contact.success")}</div>
              <p className="text-[14px] text-[#cbbf9c] mb-8">{t("contact.successDetail")}</p>
              <button
                onClick={() => setSent(false)}
                data-testid="send-another"
                className="text-[11px] tracking-[0.32em] underline underline-offset-[6px] text-[var(--gold)] hover:text-[var(--cream)] transition"
              >
                {t("contact.another")}
              </button>
            </div>
          ) : (
            // -------- Formulario --------
            <form
              onSubmit={onSubmit}
              data-testid="contact-form"
              className="bg-[var(--ink-soft)] border border-[var(--border-ed)] p-8 lg:p-12 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
            >
              {/* Nombre */}
              <Field
                label={t("contact.name")}
                name="name"
                value={form.name}
                onChange={onChange}
                error={errors.name}
                testid="contact-name"
                required
              />
              {/* Email */}
              <Field
                label={t("contact.email")}
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                error={errors.email}
                testid="contact-email"
                required
              />
              {/* Teléfono */}
              <Field
                label={t("contact.phone")}
                name="phone"
                value={form.phone}
                onChange={onChange}
                testid="contact-phone"
              />
              {/* Asunto */}
              <Field
                label={t("contact.subject")}
                name="subject"
                value={form.subject}
                onChange={onChange}
                testid="contact-subject"
              />

              {/* Tipo de proyecto (chips) */}
              <div className="md:col-span-2">
                <div className="text-[11px] tracking-[0.32em] text-[var(--gold)] mb-3">
                  {t("contact.projectType")}
                </div>
                <div className="flex flex-wrap gap-2" data-testid="project-types">
                  {Array.isArray(types) && types.map((tp) => (
                    <button
                      key={tp}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, project_type: tp }))}
                      data-testid={`pt-${tp}`}
                      className={`px-4 py-2 text-[11px] tracking-[0.18em] border transition ${
                        form.project_type === tp
                          ? "bg-[var(--gold)] border-[var(--gold)] text-[var(--ink)]"
                          : "border-[var(--border-ed)] text-[#cbbf9c] hover:border-[var(--gold)] hover:text-[var(--cream)]"
                      }`}
                    >
                      {tp}
                    </button>
                  ))}
                </div>
              </div>

              {/* Presupuesto (chips) */}
              <div className="md:col-span-2">
                <div className="text-[11px] tracking-[0.32em] text-[var(--gold)] mb-3">
                  {t("contact.budget")}
                </div>
                <div className="flex flex-wrap gap-2" data-testid="budgets">
                  {Array.isArray(budgets) && budgets.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, budget: b }))}
                      data-testid={`bg-${b}`}
                      className={`px-4 py-2 text-[11px] tracking-[0.18em] border transition ${
                        form.budget === b
                          ? "bg-[var(--gold)] border-[var(--gold)] text-[var(--ink)]"
                          : "border-[var(--border-ed)] text-[#cbbf9c] hover:border-[var(--gold)] hover:text-[var(--cream)]"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mensaje */}
              <div className="md:col-span-2">
                <label className="text-[11px] tracking-[0.32em] text-[var(--gold)]" htmlFor="c-message">
                  {t("contact.message")} <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={onChange}
                  data-testid="contact-message"
                  className={`input-ed-dark resize-none ${errors.message ? "!border-red-400" : ""}`}
                />
                <div className="flex justify-between mt-1">
                  {errors.message ? (
                    <span className="text-[11px] text-red-400">Mínimo 10 caracteres</span>
                  ) : <span />}
                  <span className="text-[11px] text-[#7a705a]">{form.message.length}/4000</span>
                </div>
              </div>

              {/* Submit */}
              <div className="md:col-span-2 mt-2 space-y-4">
                {/* Consentimiento RGPD obligatorio */}
                <label className={`flex items-start gap-3 cursor-pointer ${errors.consent ? "text-red-400" : "text-[#cbbf9c]"}`}>
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => { setConsent(e.target.checked); if (errors.consent) setErrors((er)=>({...er,consent:null})); }}
                    data-testid="contact-consent"
                    className="mt-1 w-4 h-4 accent-[var(--gold)]"
                    required
                  />
                  <span className="text-[12px] leading-[1.6]">
                    He leído y acepto la{" "}
                    <a href="/privacidad" target="_blank" rel="noopener" className="underline underline-offset-[3px] text-[var(--gold)] hover:text-[var(--cream)]">
                      política de privacidad
                    </a>{" "}
                    y el tratamiento de mis datos para responder a esta consulta. <span className="text-red-400">*</span>
                  </span>
                </label>

                <div className="flex items-center justify-between">
                  <p className="text-[11px] text-[#7a705a] max-w-[260px]">
                    * Campos obligatorios. Nunca compartiré tus datos.
                  </p>
                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="contact-submit"
                    className="btn-ink disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{t("contact.sending")}</span>
                      </>
                    ) : (
                      <>
                        <span>{t("contact.send")}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// =========================================================
// Field — Input reutilizable con label flotante minimalista
// =========================================================
function Field({ label, name, type = "text", value, onChange, error, testid, required }) {
  return (
    <div>
      <label className="text-[11px] tracking-[0.32em] text-[var(--gold)]" htmlFor={`c-${name}`}>
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <input
        id={`c-${name}`}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        data-testid={testid}
        className={`input-ed-dark ${error ? "!border-red-400" : ""}`}
      />
      {error && <span className="text-[11px] text-red-400">Campo obligatorio</span>}
    </div>
  );
}
