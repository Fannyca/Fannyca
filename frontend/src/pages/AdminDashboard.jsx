// =========================================================
// AdminDashboard.jsx — Panel admin: CRUD de obras + mensajes
// =========================================================
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api, formatApiErrorDetail } from "../lib/api";
import { Plus, Pencil, Trash2, LogOut, Inbox, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

// Componente reutilizable para formulario de obra (crear/editar)
function ArtworkForm({ initial, onSubmit, onCancel }) {
  const { t } = useTranslation();
  const [data, setData] = useState(
    initial || { title: "", subject: "", category: "editorial", image_url: "", description: "", year: "", order: 99 }
  );
  const change = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    // year/order como número o null
    const payload = {
      ...data,
      year: data.year ? Number(data.year) : null,
      order: data.order ? Number(data.order) : 0,
    };
    onSubmit(payload);
  };
  return (
    <form onSubmit={submit} data-testid="artwork-form" className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[var(--ink-soft)] border border-[var(--border-ed)] p-6 mb-8">
      <input className="input-ed-dark" placeholder="Título" value={data.title} onChange={change("title")} required data-testid="aw-title" />
      <input className="input-ed-dark" placeholder="Sujeto" value={data.subject || ""} onChange={change("subject")} data-testid="aw-subject" />
      <input className="input-ed-dark md:col-span-2" placeholder="URL imagen" value={data.image_url} onChange={change("image_url")} required data-testid="aw-image" />
      <input className="input-ed-dark" placeholder="Categoría (editorial/branding/personal)" value={data.category} onChange={change("category")} data-testid="aw-category" />
      <input className="input-ed-dark" placeholder="Año" value={data.year || ""} onChange={change("year")} data-testid="aw-year" />
      <input className="input-ed-dark" placeholder="Orden" value={data.order} onChange={change("order")} data-testid="aw-order" />
      <textarea className="input-ed-dark md:col-span-2" placeholder="Descripción" rows={3} value={data.description || ""} onChange={change("description")} data-testid="aw-desc" />
      <div className="md:col-span-2 flex gap-3">
        <button type="submit" className="btn-ink" data-testid="aw-save">{t("admin.save")}</button>
        <button type="button" onClick={onCancel} className="btn-ghost-gold" data-testid="aw-cancel">{t("admin.cancel")}</button>
      </div>
    </form>
  );
}

export default function AdminDashboard() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("artworks");              // pestaña activa
  const [artworks, setArtworks] = useState([]);
  const [messages, setMessages] = useState([]);
  const [editing, setEditing] = useState(null);            // obra en edición
  const [creating, setCreating] = useState(false);         // formulario crear

  // Carga inicial de datos (siempre se ejecuta — hooks antes de cualquier return)
  const loadArtworks = async () => {
    try { const { data } = await api.get("/artworks"); setArtworks(data); }
    catch (e) { toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Error"); }
  };
  const loadMessages = async () => {
    try { const { data } = await api.get("/admin/messages"); setMessages(data); }
    catch (e) { toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Error"); }
  };
  useEffect(() => {
    if (user && user.id) {                                  // Sólo carga si hay sesión
      loadArtworks();
      loadMessages();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // Si no hay sesión, redirigimos al login. (Los hooks ya están declarados arriba.)
  if (user === false) return <Navigate to="/admin/login" replace />;
  if (user === null)  return <div className="min-h-screen flex items-center justify-center">…</div>;

  // Crear obra
  const handleCreate = async (payload) => {
    try {
      await api.post("/admin/artworks", payload);
      toast.success("Obra creada");
      setCreating(false);
      loadArtworks();
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Error");
    }
  };

  // Actualizar obra
  const handleUpdate = async (payload) => {
    try {
      await api.put(`/admin/artworks/${editing.id}`, payload);
      toast.success("Obra actualizada");
      setEditing(null);
      loadArtworks();
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Error");
    }
  };

  // Eliminar obra
  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar obra?")) return;
    try {
      await api.delete(`/admin/artworks/${id}`);
      toast.success("Obra eliminada");
      loadArtworks();
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Error");
    }
  };

  const onLogout = async () => { await logout(); navigate("/admin/login", { replace: true }); };

  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--cream)]">
      {/* Cabecera del panel */}
      <header className="bg-[var(--ink-soft)] text-[var(--cream)] border-b border-[var(--border-ed)]">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
          <div className="font-serif-ed tracking-[0.18em] text-[var(--gold)]">MARTÍ RIBA · {t("admin.dashboard")}</div>
          <div className="flex items-center gap-4">
            <span className="text-[12px] tracking-[0.2em] text-[#cbbf9c]">{user.email}</span>
            <button onClick={onLogout} data-testid="logout-btn" className="btn-ghost-gold !text-[var(--cream)] !border-[var(--gold)]/60 flex items-center gap-2">
              <LogOut className="w-4 h-4" /> {t("admin.logout")}
            </button>
          </div>
        </div>
      </header>

      {/* Pestañas */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 mt-8">
        <div className="flex gap-2 border-b border-[var(--border-ed)] mb-6">
          <button
            data-testid="tab-artworks"
            onClick={() => setTab("artworks")}
            className={`px-5 py-3 text-[12px] tracking-[0.28em] flex items-center gap-2 ${tab === "artworks" ? "border-b-2 border-[var(--gold)] text-[var(--cream)]" : "text-[#7a705a]"}`}
          >
            <ImageIcon className="w-4 h-4" /> {t("admin.artworks")} ({artworks.length})
          </button>
          <button
            data-testid="tab-messages"
            onClick={() => setTab("messages")}
            className={`px-5 py-3 text-[12px] tracking-[0.28em] flex items-center gap-2 ${tab === "messages" ? "border-b-2 border-[var(--gold)] text-[var(--cream)]" : "text-[#7a705a]"}`}
          >
            <Inbox className="w-4 h-4" /> {t("admin.messages")} ({messages.length})
          </button>
        </div>

        {tab === "artworks" && (
          <div>
            <div className="flex justify-end mb-4">
              <button onClick={() => { setCreating(true); setEditing(null); }} data-testid="new-artwork-btn" className="btn-ink">
                <Plus className="w-4 h-4" /> {t("admin.newArtwork")}
              </button>
            </div>
            {creating && (
              <ArtworkForm onSubmit={handleCreate} onCancel={() => setCreating(false)} />
            )}
            {editing && (
              <ArtworkForm initial={editing} onSubmit={handleUpdate} onCancel={() => setEditing(null)} />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {artworks.map((a) => (
                <div key={a.id} data-testid={`admin-aw-${a.id}`} className="bg-[var(--ink-soft)] border border-[var(--border-ed)] flex">
                  <img src={a.image_url} alt={a.title} className="w-28 h-32 object-cover" />
                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] tracking-[0.28em] text-[var(--gold)] uppercase">{a.category}</div>
                      <div className="font-serif-ed text-lg text-[var(--cream)]">{a.title}</div>
                      <div className="text-[11px] text-[#7a705a]">{a.year} · orden {a.order}</div>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => { setEditing(a); setCreating(false); }} data-testid={`edit-${a.id}`} className="text-[11px] tracking-[0.2em] flex items-center gap-1 px-2 py-1 border border-[var(--border-ed)] hover:border-[var(--gold)] text-[var(--cream)]">
                        <Pencil className="w-3 h-3" /> {t("admin.edit")}
                      </button>
                      <button onClick={() => handleDelete(a.id)} data-testid={`delete-${a.id}`} className="text-[11px] tracking-[0.2em] flex items-center gap-1 px-2 py-1 border border-[var(--border-ed)] hover:border-red-500 text-[var(--cream)] hover:text-red-500">
                        <Trash2 className="w-3 h-3" /> {t("admin.delete")}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "messages" && (
          <div className="grid grid-cols-1 gap-4 pb-12">
            {messages.length === 0 && (
              <div className="text-[#7a705a] text-sm">Sin mensajes aún.</div>
            )}
            {messages.map((m) => (
              <div key={m.id} data-testid={`msg-${m.id}`} className="bg-[var(--ink-soft)] border border-[var(--border-ed)] p-5">
                <div className="flex flex-wrap items-baseline gap-3 mb-2">
                  <div className="font-serif-ed text-lg text-[var(--cream)]">{m.name}</div>
                  <a href={`mailto:${m.email}`} className="text-[12px] text-[var(--gold)]">{m.email}</a>
                  <div className="text-[11px] text-[#7a705a] ml-auto">{new Date(m.created_at).toLocaleString()}</div>
                </div>
                {m.subject && <div className="text-[12px] tracking-[0.18em] uppercase mb-2 text-[#cbbf9c]">{m.subject}</div>}
                <p className="text-[14px] leading-[1.7] text-[#cbbf9c] whitespace-pre-wrap">{m.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
