import { statusBadge } from "../utils/badges.jsx";

export default function PaymentsPage({ residents, setResidents }) {
  const paid = residents.filter((r) => r.status === "paid");
  const unpaid = residents.filter((r) => r.status !== "paid");
  const cotisation = 300;

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Cotisations</div>
          <div className="page-subtitle">Suivi des paiements mensuels — 300 MAD / appartement</div>
        </div>
      </div>
      <div className="page-content">
        <div className="payment-overview">
          <div className="paid-card">
            <div className="payment-card-title">Total Collecté</div>
            <div className="payment-card-amount">{(paid.length * cotisation).toLocaleString()} MAD</div>
            <div className="payment-card-count">{paid.length} résidents ont payé</div>
            <div style={{ marginTop: "1rem" }}>
              <div className="progress-bar" style={{ background: "rgba(255,255,255,0.1)" }}>
                <div
                  className="progress-fill"
                  style={{
                    width: `${Math.round((paid.length / residents.length) * 100)}%`,
                    background: "#2da86e",
                  }}
                ></div>
              </div>
            </div>
          </div>
          <div className="unpaid-card">
            <div className="payment-card-title">À Collecter</div>
            <div className="payment-card-amount">{(unpaid.length * cotisation).toLocaleString()} MAD</div>
            <div className="payment-card-count">{unpaid.length} résidents n'ont pas payé</div>
            <div style={{ marginTop: "1rem" }}>
              <div className="progress-bar" style={{ background: "rgba(255,255,255,0.1)" }}>
                <div
                  className="progress-fill"
                  style={{
                    width: `${Math.round((unpaid.length / residents.length) * 100)}%`,
                    background: "#e05c5c",
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: "1.5rem" }}>
          <div className="card-header">
            <div className="card-title" style={{ color: "#2da86e" }}>
              ✓ Résidents Payés ({paid.length})
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Résident</th>
                  <th>Appartement</th>
                  <th>Montant</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paid.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="empty-state">
                        <div className="empty-icon">💸</div>
                        <div className="empty-title">Aucun paiement reçu</div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paid.map((r) => (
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
                      <td>
                        <span style={{ fontFamily: "JetBrains Mono", fontWeight: 600, color: "#2da86e" }}>
                          {cotisation} MAD
                        </span>
                      </td>
                      <td>{statusBadge("paid")}</td>
                      <td>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() =>
                            setResidents(
                              residents.map((x) => (x.id === r.id ? { ...x, status: "unpaid" } : x))
                            )
                          }
                        >
                          Annuler
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title" style={{ color: "#e05c5c" }}>
              ✗ Résidents Impayés ({unpaid.length})
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Résident</th>
                  <th>Appartement</th>
                  <th>Montant dû</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {unpaid.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="empty-state">
                        <div className="empty-icon">🎉</div>
                        <div className="empty-title">Tout le monde a payé!</div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  unpaid.map((r) => (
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
                      <td>
                        <span style={{ fontFamily: "JetBrains Mono", fontWeight: 600, color: "#e05c5c" }}>
                          {cotisation} MAD
                        </span>
                      </td>
                      <td>{statusBadge(r.status)}</td>
                      <td>
                        <button
                          className="btn btn-gold btn-sm"
                          onClick={() =>
                            setResidents(
                              residents.map((x) => (x.id === r.id ? { ...x, status: "paid" } : x))
                            )
                          }
                        >
                          Marquer payé ✓
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
