import { NavLink } from "react-router-dom";

export default function Sidebar({ navItems, residentsCount }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-text">
          Syndic<span>Pro</span>
        </div>
        <div className="logo-sub">Gestion Immobilière</div>
      </div>

      <div className="sidebar-building">
        <div className="building-label">Immeuble actif</div>
        <div className="building-name">Résidence Al Wifaq</div>
        <div className="building-meta">Marrakech · {residentsCount} appartements</div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Navigation</div>
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.to}
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            end
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
            {item.badge && (
              <span className={`nav-badge ${item.badgeClass || ""}`}>{item.badge}</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="syndic-card">
          <div className="syndic-avatar">MS</div>
          <div className="syndic-info">
            <div className="syndic-name">Mohammed Syndic</div>
            <div className="syndic-role">Administrateur</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
