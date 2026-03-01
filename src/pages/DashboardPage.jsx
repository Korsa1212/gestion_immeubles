import { statusBadge } from "../utils/badges.jsx";

export default function DashboardPage({ residents, expenses, complaints }) {
  const paid = residents.filter((r) => r.status === "paid").length;
  const unpaid = residents.filter((r) => r.status !== "paid").length;
  const totalCollected = paid * 300;
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const balance = totalCollected - totalExpenses;
  const openComplaints = complaints.filter((c) => c.status === "open").length;

  const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"];
  const bars = [2100, 2400, 1800, 2700, 2400, totalCollected];
  const maxBar = Math.max(...bars);

  const donutPaid = Math.round((paid / residents.length) * 100);

  return (
    <div>
      <div style={{ padding: "2rem 2.5rem 0" }}>
        <div className="page-title">Tableau de Bord</div>
        <div className="page-subtitle">Résidence Al Wifaq — Juin 2025</div>
      </div>
      <div className="page-content">
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-card-label">Résidents</div>
            <div className="stat-card-value">{residents.length}</div>
            <div className="stat-card-change">↑ Tous actifs</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Collecté ce mois</div>
            <div className="stat-card-value green">
              {totalCollected.toLocaleString()} <span style={{ fontSize: "1rem" }}>MAD</span>
            </div>
            <div className="stat-card-change">{paid} paiements reçus</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Balance</div>
            <div className="stat-card-value gold">
              {balance.toLocaleString()} <span style={{ fontSize: "1rem" }}>MAD</span>
            </div>
            <div
              className="stat-card-change"
              style={{ color: balance >= 0 ? "#2da86e" : "#e05c5c" }}
            >
              {balance >= 0 ? "↑ Positif" : "↓ Déficit"}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Réclamations</div>
            <div className="stat-card-value red">{openComplaints}</div>
            <div className="stat-card-change" style={{ color: "#e05c5c" }}>
              en attente
            </div>
          </div>
        </div>

        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <div className="card-title">Paiements ce mois</div>
            </div>
            <div className="card-body">
              <div className="donut-container">
                <svg width="100" height="100" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#f0ede8" strokeWidth="12" />
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="#2da86e"
                    strokeWidth="12"
                    strokeDasharray={`${donutPaid * 2.39} ${(100 - donutPaid) * 2.39}`}
                    strokeDashoffset="59.7"
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                  <text
                    x="50"
                    y="50"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    style={{
                      fontFamily: "Syne",
                      fontWeight: 800,
                      fontSize: "18px",
                      fill: "#12111a",
                    }}
                  >
                    {donutPaid}%
                  </text>
                </svg>
                <div className="donut-legend">
                  <div className="legend-item">
                    <div className="legend-dot" style={{ background: "#2da86e" }}></div>
                    {paid} Payés
                  </div>
                  <div className="legend-item">
                    <div className="legend-dot" style={{ background: "#e05c5c" }}></div>
                    {unpaid} Impayés
                  </div>
                  <div style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "#8a8a9a" }}>
                    Objectif: {residents.length * 300} MAD
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "1.2rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.75rem",
                    color: "#8a8a9a",
                    marginBottom: "0.4rem",
                  }}
                >
                  <span>Progression</span>
                  <span>
                    {totalCollected} / {residents.length * 300} MAD
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${donutPaid}%`,
                      background: "linear-gradient(90deg, #2da86e, #7ddcaa)",
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Historique des cotisations</div>
              <span className="badge badge-gray">6 mois</span>
            </div>
            <div className="card-body">
              <div className="bar-chart">
                {bars.map((v, i) => (
                  <div key={i} className="bar-col">
                    <div
                      className="bar-fill"
                      title={`${v} MAD`}
                      style={{
                        height: `${(v / maxBar) * 80}px`,
                        background:
                          i === 5
                            ? "linear-gradient(180deg,#c9a84c,#e8c97a)"
                            : "#e8e4d9",
                      }}
                    ></div>
                    <span className="bar-label">{months[i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginTop: "1.5rem" }}>
          <div className="card-header">
            <div className="card-title">Résidents — Statut rapide</div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Résident</th>
                  <th>Appartement</th>
                  <th>Statut paiement</th>
                  <th>Contact</th>
                </tr>
              </thead>
              <tbody>
                {residents.slice(0, 5).map((r) => (
                  <tr key={r.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                        <div className={`avatar ${r.color}`}>{r.avatar}</div>
                        <span style={{ fontWeight: 500 }}>{r.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-gray">{r.apt}</span>
                    </td>
                    <td>{statusBadge(r.status)}</td>
                    <td
                      style={{
                        fontFamily: "JetBrains Mono",
                        fontSize: "0.78rem",
                        color: "#6a6a7a",
                      }}
                    >
                      {r.phone}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
