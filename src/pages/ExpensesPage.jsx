import { useState } from "react";

import { catColors } from "../utils/categoryColors.js";

export default function ExpensesPage({ expenses, setExpenses }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    desc: "",
    amount: "",
    date: "",
    cat: "Maintenance",
    receipt: false,
  });

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  const addExpense = () => {
    if (!form.desc || !form.amount || !form.date) return;
    setExpenses([{ id: Date.now(), ...form, amount: parseFloat(form.amount) }, ...expenses]);
    setForm({ desc: "", amount: "", date: "", cat: "Maintenance", receipt: false });
    setShowModal(false);
  };

  const removeExpense = (id) => setExpenses(expenses.filter((e) => e.id !== id));

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Dépenses</div>
          <div className="page-subtitle">
            Total ce mois: <strong style={{ color: "#e05c5c" }}>{total.toLocaleString()} MAD</strong>
          </div>
        </div>
        <button className="btn btn-gold" onClick={() => setShowModal(true)}>
          + Ajouter dépense
        </button>
      </div>
      <div className="page-content">
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Catégorie</th>
                  <th>Date</th>
                  <th>Montant</th>
                  <th>Facture</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((e) => (
                  <tr key={e.id}>
                    <td style={{ fontWeight: 500 }}>{e.desc}</td>
                    <td>
                      <span
                        className="badge"
                        style={{ background: `${catColors[e.cat]}22`, color: catColors[e.cat] }}
                      >
                        {e.cat}
                      </span>
                    </td>
                    <td style={{ fontFamily: "JetBrains Mono", fontSize: "0.78rem", color: "#6a6a7a" }}>
                      {e.date}
                    </td>
                    <td>
                      <span
                        style={{ fontFamily: "JetBrains Mono", fontWeight: 700, color: "#e05c5c" }}
                      >
                        {e.amount.toLocaleString()} MAD
                      </span>
                    </td>
                    <td>
                      {e.receipt ? (
                        <span className="badge badge-green">📎 Oui</span>
                      ) : (
                        <span className="badge badge-gray">Non</span>
                      )}
                    </td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => removeExpense(e.id)}>
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div
            style={{
              padding: "1rem 1.5rem",
              borderTop: "2px solid #f0ede8",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <span
              style={{
                fontFamily: "JetBrains Mono",
                fontSize: "0.9rem",
                fontWeight: 700,
                color: "#e05c5c",
              }}
            >
              Total: {total.toLocaleString()} MAD
            </span>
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
              <div className="modal-title">Nouvelle Dépense</div>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Description *</label>
                <input
                  className="form-input"
                  placeholder="Ex: Réparation ascenseur"
                  value={form.desc}
                  onChange={(e) => setForm({ ...form, desc: e.target.value })}
                />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Montant (MAD) *</label>
                  <input
                    className="form-input"
                    type="number"
                    placeholder="0"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Date *</label>
                  <input
                    className="form-input"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Catégorie</label>
                <select
                  className="form-input"
                  value={form.cat}
                  onChange={(e) => setForm({ ...form, cat: e.target.value })}
                >
                  {Object.keys(catColors).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group" style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                <input
                  type="checkbox"
                  id="receipt"
                  checked={form.receipt}
                  onChange={(e) => setForm({ ...form, receipt: e.target.checked })}
                  style={{ width: "16px", height: "16px", accentColor: "#c9a84c" }}
                />
                <label
                  htmlFor="receipt"
                  className="form-label"
                  style={{ marginBottom: 0, cursor: "pointer" }}
                >
                  Facture disponible
                </label>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>
                Annuler
              </button>
              <button className="btn btn-gold" onClick={addExpense}>
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
