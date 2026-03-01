import { useState } from "react";

import { statusBadge } from "../utils/badges.jsx";

export default function ResidentsPage({ residents, setResidents }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    apt: "",
    phone: "",
    email: "",
    status: "paid",
  });

  const avatarColors = ["", "avatar-blue", "avatar-green", "avatar-red", "avatar-purple"];

  const addResident = () => {
    if (!form.name || !form.apt) return;
    const initials = form.name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
    const color = avatarColors[Math.floor(Math.random() * avatarColors.length)];
    setResidents([...residents, { id: Date.now(), ...form, avatar: initials, color }]);
    setForm({ name: "", apt: "", phone: "", email: "", status: "paid" });
    setShowModal(false);
  };

  const removeResident = (id) => setResidents(residents.filter((r) => r.id !== id));

  const toggleStatus = (id) => {
    setResidents(
      residents.map((r) =>
        r.id === id ? { ...r, status: r.status === "paid" ? "unpaid" : "paid" } : r
      )
    );
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Copropriétaires</div>
          <div className="page-subtitle">{residents.length} résidents enregistrés</div>
        </div>
        <button className="btn btn-gold" onClick={() => setShowModal(true)}>
          + Ajouter un résident
        </button>
      </div>
      <div className="page-content">
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Appartement</th>
                  <th>Téléphone</th>
                  <th>Email</th>
                  <th>Paiement</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {residents.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                        <div className={`avatar ${r.color}`}>{r.avatar}</div>
                        <span style={{ fontWeight: 600 }}>{r.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-blue">{r.apt}</span>
                    </td>
                    <td style={{ fontFamily: "JetBrains Mono", fontSize: "0.8rem" }}>{r.phone}</td>
                    <td style={{ color: "#6a6a7a", fontSize: "0.82rem" }}>{r.email}</td>
                    <td>{statusBadge(r.status)}</td>
                    <td>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button className="btn btn-outline btn-sm" onClick={() => toggleStatus(r.id)}>
                          {r.status === "paid" ? "Marquer impayé" : "Marquer payé"}
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => removeResident(r.id)}>
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">Nouveau Résident</div>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Nom complet *</label>
                  <input
                    className="form-input"
                    placeholder="Karim Benali"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Appartement *</label>
                  <input
                    className="form-input"
                    placeholder="A101"
                    value={form.apt}
                    onChange={(e) => setForm({ ...form, apt: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Téléphone</label>
                <input
                  className="form-input"
                  placeholder="06 XX XX XX XX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  className="form-input"
                  placeholder="email@exemple.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Statut paiement</label>
                <select
                  className="form-input"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="paid">Payé</option>
                  <option value="unpaid">Impayé</option>
                  <option value="late">En retard</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>
                Annuler
              </button>
              <button className="btn btn-gold" onClick={addResident}>
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
