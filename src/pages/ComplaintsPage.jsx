import { useState } from "react";

import { priorityBadge, statusBadge } from "../utils/badges.jsx";

export default function ComplaintsPage({ complaints, setComplaints }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ from: "", apt: "", subject: "", desc: "", priority: "medium" });

  const addComplaint = () => {
    if (!form.from || !form.subject) return;
    const initials = form.from
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
    setComplaints([
      {
        id: Date.now(),
        ...form,
        date: new Date().toISOString().split("T")[0],
        status: "open",
        avatar: initials,
      },
      ...complaints,
    ]);
    setForm({ from: "", apt: "", subject: "", desc: "", priority: "medium" });
    setShowModal(false);
  };

  const updateStatus = (id, status) =>
    setComplaints(complaints.map((c) => (c.id === id ? { ...c, status } : c)));

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Réclamations</div>
          <div className="page-subtitle">
            {complaints.filter((c) => c.status === "open").length} ouvertes ·{" "}
            {complaints.filter((c) => c.status === "in-progress").length} en cours
          </div>
        </div>
        <button className="btn btn-gold" onClick={() => setShowModal(true)}>
          + Nouvelle réclamation
        </button>
      </div>
      <div className="page-content">
        {complaints.map((c) => (
          <div key={c.id} className="complaint-card">
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "1rem",
                marginBottom: "0.7rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                <div className="avatar avatar-blue">{c.avatar || c.from?.slice(0, 2).toUpperCase()}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "#12111a" }}>{c.subject}</div>
                  <div style={{ fontSize: "0.75rem", color: "#8a8a9a" }}>
                    {c.from} · Apt {c.apt} · {c.date}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
                {priorityBadge(c.priority)}
                {statusBadge(c.status)}
              </div>
            </div>
            <p style={{ fontSize: "0.87rem", color: "#4a4a6a", lineHeight: 1.6, marginBottom: "1rem" }}>
              {c.desc}
            </p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {c.status !== "in-progress" && c.status !== "resolved" && (
                <button className="btn btn-outline btn-sm" onClick={() => updateStatus(c.id, "in-progress")}>
                  ▶ En cours
                </button>
              )}
              {c.status !== "resolved" && (
                <button
                  className="btn btn-sm"
                  style={{
                    background: "rgba(45,168,110,0.1)",
                    color: "#2da86e",
                    border: "1px solid rgba(45,168,110,0.2)",
                  }}
                  onClick={() => updateStatus(c.id, "resolved")}
                >
                  ✓ Résoudre
                </button>
              )}
              {c.status === "resolved" && (
                <button className="btn btn-outline btn-sm" onClick={() => updateStatus(c.id, "open")}>
                  ↩ Rouvrir
                </button>
              )}
            </div>
          </div>
        ))}

        {complaints.length === 0 && (
          <div className="card">
            <div className="empty-state">
              <div className="empty-icon">🏠</div>
              <div className="empty-title">Aucune réclamation</div>
              <p>L'immeuble est au calme!</p>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">Nouvelle Réclamation</div>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Nom du résident *</label>
                  <input
                    className="form-input"
                    placeholder="Karim Benali"
                    value={form.from}
                    onChange={(e) => setForm({ ...form, from: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Appartement</label>
                  <input
                    className="form-input"
                    placeholder="A101"
                    value={form.apt}
                    onChange={(e) => setForm({ ...form, apt: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Sujet *</label>
                <input
                  className="form-input"
                  placeholder="Ex: Fuite d'eau"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  placeholder="Décrivez le problème..."
                  value={form.desc}
                  onChange={(e) => setForm({ ...form, desc: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Priorité</label>
                <select
                  className="form-input"
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                >
                  <option value="high">Urgent</option>
                  <option value="medium">Moyen</option>
                  <option value="low">Faible</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>
                Annuler
              </button>
              <button className="btn btn-gold" onClick={addComplaint}>
                Soumettre
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
