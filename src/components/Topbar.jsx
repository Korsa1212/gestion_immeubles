export default function Topbar() {
  return (
    <div className="topbar">
      <div className="topbar-date">
        {new Date().toLocaleDateString("fr-MA", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </div>
      <button className="notif-btn">
        🔔
        <div className="notif-dot"></div>
      </button>
      <button className="btn btn-outline btn-sm">⚙ Paramètres</button>
    </div>
  );
}
