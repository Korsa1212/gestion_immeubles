import { useState } from "react";

// ── STYLES ──────────────────────────────────────────────────────────────────
const style = document.createElement("style");
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Figtree:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #root { height: 100%; }

  body {
    font-family: 'Figtree', sans-serif;
    background: #f0ede8;
    color: #1a1a2e;
    font-weight: 400;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #c9a84c44; border-radius: 2px; }

  .app-shell {
    display: flex;
    height: 100vh;
    overflow: hidden;
  }

  /* ── SIDEBAR ── */
  .sidebar {
    width: 240px;
    background: #12111a;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    border-right: 1px solid rgba(255,255,255,0.06);
  }

  .sidebar-logo {
    padding: 1.8rem 1.5rem 1.5rem;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }

  .logo-text {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.02em;
  }

  .logo-text span { color: #c9a84c; }

  .logo-sub {
    font-size: 0.68rem;
    color: rgba(255,255,255,0.3);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-top: 2px;
  }

  .sidebar-building {
    padding: 1.2rem 1.5rem;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }

  .building-label {
    font-size: 0.65rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.25);
    margin-bottom: 0.4rem;
  }

  .building-name {
    font-family: 'Syne', sans-serif;
    font-size: 0.95rem;
    font-weight: 600;
    color: #fff;
  }

  .building-meta {
    font-size: 0.75rem;
    color: rgba(255,255,255,0.4);
    margin-top: 1px;
  }

  .sidebar-nav {
    flex: 1;
    padding: 1rem 0.8rem;
    display: flex;
    flex-direction: column;
    gap: 2px;
    overflow-y: auto;
  }

  .nav-section-label {
    font-size: 0.62rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.2);
    padding: 0.8rem 0.7rem 0.3rem;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.65rem 0.9rem;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.15s;
    color: rgba(255,255,255,0.45);
    font-size: 0.85rem;
    font-weight: 500;
    border: none;
    background: none;
    width: 100%;
    text-align: left;
  }

  .nav-item:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.8); }

  .nav-item.active {
    background: rgba(201,168,76,0.15);
    color: #c9a84c;
  }

  .nav-item.active .nav-icon { opacity: 1; }

  .nav-icon { font-size: 1rem; opacity: 0.6; }

  .nav-badge {
    margin-left: auto;
    background: #e05c5c;
    color: #fff;
    font-size: 0.62rem;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 10px;
    font-family: 'JetBrains Mono', monospace;
  }

  .nav-badge.gold { background: rgba(201,168,76,0.25); color: #c9a84c; }

  .sidebar-footer {
    padding: 1rem 1.5rem;
    border-top: 1px solid rgba(255,255,255,0.06);
  }

  .syndic-card {
    display: flex;
    align-items: center;
    gap: 0.7rem;
  }

  .syndic-avatar {
    width: 34px;
    height: 34px;
    background: linear-gradient(135deg, #c9a84c, #e8c97a);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 0.85rem;
    color: #12111a;
    flex-shrink: 0;
  }

  .syndic-info { flex: 1; min-width: 0; }
  .syndic-name { font-size: 0.82rem; color: #fff; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .syndic-role { font-size: 0.68rem; color: rgba(255,255,255,0.3); }

  /* ── MAIN ── */
  .main {
    flex: 1;
    overflow-y: auto;
    background: #f0ede8;
  }

  .page-header {
    padding: 2rem 2.5rem 0;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .page-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.8rem;
    font-weight: 800;
    color: #12111a;
    letter-spacing: -0.02em;
  }

  .page-subtitle {
    font-size: 0.85rem;
    color: #8a8a9a;
    margin-top: 2px;
  }

  .page-content { padding: 1.5rem 2.5rem 3rem; }

  /* ── CARDS ── */
  .card {
    background: #fff;
    border-radius: 12px;
    border: 1px solid rgba(0,0,0,0.06);
    box-shadow: 0 1px 4px rgba(0,0,0,0.04);
  }

  .stat-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .stat-card {
    background: #fff;
    border-radius: 12px;
    padding: 1.3rem 1.5rem;
    border: 1px solid rgba(0,0,0,0.06);
    box-shadow: 0 1px 4px rgba(0,0,0,0.04);
  }

  .stat-card-label {
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #8a8a9a;
    margin-bottom: 0.6rem;
  }

  .stat-card-value {
    font-family: 'Syne', sans-serif;
    font-size: 2rem;
    font-weight: 800;
    color: #12111a;
    letter-spacing: -0.03em;
    line-height: 1;
  }

  .stat-card-value.green { color: #2da86e; }
  .stat-card-value.red { color: #e05c5c; }
  .stat-card-value.gold { color: #c9a84c; }

  .stat-card-change {
    font-size: 0.75rem;
    color: #2da86e;
    margin-top: 0.4rem;
    display: flex;
    align-items: center;
    gap: 3px;
  }

  /* ── TABLE ── */
  .table-wrap { overflow-x: auto; }

  table { width: 100%; border-collapse: collapse; }

  thead th {
    padding: 0.85rem 1.2rem;
    text-align: left;
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #8a8a9a;
    border-bottom: 1px solid #f0ede8;
    font-weight: 600;
    white-space: nowrap;
  }

  tbody td {
    padding: 0.9rem 1.2rem;
    font-size: 0.875rem;
    color: #2a2a3e;
    border-bottom: 1px solid #f8f6f2;
    vertical-align: middle;
  }

  tbody tr:last-child td { border-bottom: none; }
  tbody tr:hover td { background: #faf9f6; }

  /* ── BADGES ── */
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.72rem;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 20px;
    white-space: nowrap;
  }

  .badge-green { background: rgba(45,168,110,0.1); color: #2da86e; }
  .badge-red { background: rgba(224,92,92,0.1); color: #e05c5c; }
  .badge-yellow { background: rgba(201,168,76,0.15); color: #b8952a; }
  .badge-blue { background: rgba(74,144,217,0.1); color: #4a90d9; }
  .badge-gray { background: rgba(0,0,0,0.06); color: #6a6a7a; }

  /* ── BUTTONS ── */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.55rem 1.2rem;
    border-radius: 8px;
    font-family: 'Figtree', sans-serif;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: all 0.15s;
    white-space: nowrap;
  }

  .btn-primary {
    background: #12111a;
    color: #fff;
  }
  .btn-primary:hover { background: #2a2940; }

  .btn-gold {
    background: linear-gradient(135deg, #c9a84c, #e8c97a);
    color: #12111a;
  }
  .btn-gold:hover { opacity: 0.9; transform: translateY(-1px); }

  .btn-outline {
    background: transparent;
    color: #2a2a3e;
    border: 1px solid rgba(0,0,0,0.12);
  }
  .btn-outline:hover { background: #f0ede8; }

  .btn-danger {
    background: rgba(224,92,92,0.1);
    color: #e05c5c;
    border: 1px solid rgba(224,92,92,0.2);
  }
  .btn-danger:hover { background: rgba(224,92,92,0.18); }

  .btn-sm { padding: 0.35rem 0.8rem; font-size: 0.75rem; }

  /* ── CARD HEADER ── */
  .card-header {
    padding: 1.2rem 1.5rem;
    border-bottom: 1px solid #f0ede8;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .card-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: #12111a;
  }

  .card-body { padding: 1.2rem 1.5rem; }

  /* ── AVATAR ── */
  .avatar {
    width: 34px; height: 34px;
    border-radius: 8px;
    background: linear-gradient(135deg, #e8c97a, #c9a84c);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-weight: 700; font-size: 0.75rem;
    color: #12111a; flex-shrink: 0;
  }

  .avatar-blue { background: linear-gradient(135deg, #6eb5f7, #4a90d9); color: #fff; }
  .avatar-green { background: linear-gradient(135deg, #7ddcaa, #2da86e); color: #fff; }
  .avatar-red { background: linear-gradient(135deg, #f5a0a0, #e05c5c); color: #fff; }
  .avatar-purple { background: linear-gradient(135deg, #c4a0f5, #8b5cf6); color: #fff; }

  /* ── FORM ── */
  .form-group { margin-bottom: 1rem; }
  .form-label { display: block; font-size: 0.78rem; font-weight: 600; color: #4a4a6a; margin-bottom: 0.4rem; letter-spacing: 0.04em; }
  .form-input {
    width: 100%; padding: 0.65rem 0.9rem;
    border: 1.5px solid rgba(0,0,0,0.1);
    border-radius: 8px;
    font-family: 'Figtree', sans-serif;
    font-size: 0.875rem; color: #12111a;
    background: #fff; outline: none;
    transition: border-color 0.15s;
  }
  .form-input:focus { border-color: #c9a84c; }
  .form-input::placeholder { color: #b0b0c0; }
  select.form-input { cursor: pointer; }
  textarea.form-input { resize: vertical; min-height: 90px; }

  /* ── MODAL ── */
  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(18,17,26,0.6);
    backdrop-filter: blur(4px);
    z-index: 1000;
    display: flex; align-items: center; justify-content: center;
    padding: 1rem;
  }

  .modal {
    background: #fff;
    border-radius: 16px;
    width: 100%; max-width: 480px;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  }

  .modal-header {
    padding: 1.5rem 1.5rem 1rem;
    border-bottom: 1px solid #f0ede8;
    display: flex; align-items: center; justify-content: space-between;
  }

  .modal-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.1rem; font-weight: 800; color: #12111a;
  }

  .modal-close {
    width: 30px; height: 30px;
    background: #f0ede8; border: none; border-radius: 6px;
    cursor: pointer; font-size: 1rem; color: #6a6a7a;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.15s;
  }
  .modal-close:hover { background: #e0ddd8; }

  .modal-body { padding: 1.5rem; }
  .modal-footer { padding: 1rem 1.5rem; border-top: 1px solid #f0ede8; display: flex; gap: 0.7rem; justify-content: flex-end; }

  /* ── TWO COL GRID ── */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }

  /* ── EMPTY STATE ── */
  .empty-state {
    text-align: center; padding: 3rem 2rem;
    color: #8a8a9a;
  }
  .empty-icon { font-size: 2.5rem; margin-bottom: 0.8rem; }
  .empty-title { font-family: 'Syne', sans-serif; font-weight: 700; color: #2a2a3e; margin-bottom: 0.4rem; }

  /* ── PROGRESS BAR ── */
  .progress-bar { height: 6px; background: #f0ede8; border-radius: 3px; overflow: hidden; }
  .progress-fill { height: 100%; border-radius: 3px; transition: width 0.4s; }

  /* ── COMPLAINT CARD ── */
  .complaint-card {
    background: #fff;
    border-radius: 12px;
    border: 1px solid rgba(0,0,0,0.06);
    padding: 1.2rem 1.5rem;
    margin-bottom: 0.8rem;
    transition: box-shadow 0.15s;
  }
  .complaint-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08); }

  /* ── CHAT ── */
  .chat-layout {
    display: grid;
    grid-template-columns: 260px 1fr;
    gap: 0;
    height: 520px;
    overflow: hidden;
  }

  .chat-list {
    border-right: 1px solid #f0ede8;
    overflow-y: auto;
  }

  .chat-item {
    padding: 0.9rem 1.2rem;
    cursor: pointer;
    display: flex; align-items: center; gap: 0.8rem;
    border-bottom: 1px solid #f8f6f2;
    transition: background 0.15s;
  }
  .chat-item:hover { background: #faf9f6; }
  .chat-item.active { background: rgba(201,168,76,0.08); }

  .chat-name { font-size: 0.85rem; font-weight: 600; color: #12111a; }
  .chat-preview { font-size: 0.75rem; color: #8a8a9a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 140px; }

  .chat-window {
    display: flex; flex-direction: column;
  }

  .chat-header {
    padding: 1rem 1.2rem;
    border-bottom: 1px solid #f0ede8;
    display: flex; align-items: center; gap: 0.8rem;
  }

  .chat-messages {
    flex: 1; overflow-y: auto;
    padding: 1rem;
    display: flex; flex-direction: column; gap: 0.8rem;
  }

  .message {
    max-width: 70%;
    padding: 0.7rem 1rem;
    border-radius: 12px;
    font-size: 0.85rem;
    line-height: 1.5;
  }

  .message.received {
    background: #f0ede8;
    color: #2a2a3e;
    border-radius: 12px 12px 12px 2px;
    align-self: flex-start;
  }

  .message.sent {
    background: #12111a;
    color: rgba(255,255,255,0.9);
    border-radius: 12px 12px 2px 12px;
    align-self: flex-end;
  }

  .message-time { font-size: 0.65rem; opacity: 0.5; margin-top: 3px; }

  .chat-input-bar {
    padding: 0.8rem 1rem;
    border-top: 1px solid #f0ede8;
    display: flex; gap: 0.6rem; align-items: center;
  }

  .chat-input {
    flex: 1; padding: 0.6rem 1rem;
    border: 1.5px solid rgba(0,0,0,0.1);
    border-radius: 20px;
    font-family: 'Figtree', sans-serif;
    font-size: 0.85rem; outline: none;
    transition: border-color 0.15s;
    background: #faf9f6;
  }
  .chat-input:focus { border-color: #c9a84c; background: #fff; }

  .send-btn {
    width: 36px; height: 36px;
    background: #12111a;
    border: none; border-radius: 50%;
    color: #fff; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.9rem;
    transition: background 0.15s;
  }
  .send-btn:hover { background: #c9a84c; color: #12111a; }

  /* ── PAYMENT BAR ── */
  .payment-overview {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .paid-card {
    background: linear-gradient(135deg, #1a2e1f 0%, #2da86e22 100%);
    border: 1px solid rgba(45,168,110,0.2);
    border-radius: 12px; padding: 1.5rem;
    position: relative; overflow: hidden;
  }

  .unpaid-card {
    background: linear-gradient(135deg, #2e1a1a 0%, #e05c5c22 100%);
    border: 1px solid rgba(224,92,92,0.2);
    border-radius: 12px; padding: 1.5rem;
    position: relative; overflow: hidden;
  }

  .payment-card-title { font-size: 0.72rem; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-bottom: 0.8rem; }
  .payment-card-amount { font-family: 'Syne', sans-serif; font-size: 2.2rem; font-weight: 800; color: #fff; letter-spacing: -0.04em; }
  .payment-card-count { font-size: 0.8rem; color: rgba(255,255,255,0.5); margin-top: 0.3rem; }

  /* ── TOPBAR ── */
  .topbar {
    padding: 1rem 2.5rem;
    display: flex; align-items: center; justify-content: flex-end;
    gap: 1rem;
    border-bottom: 1px solid rgba(0,0,0,0.06);
    background: #f0ede8;
    position: sticky; top: 0; z-index: 10;
  }

  .topbar-date {
    font-size: 0.78rem;
    color: #8a8a9a;
    font-family: 'JetBrains Mono', monospace;
    margin-right: auto;
  }

  .notif-btn {
    position: relative;
    width: 36px; height: 36px;
    background: #fff; border: 1px solid rgba(0,0,0,0.08);
    border-radius: 8px; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; color: #4a4a6a;
    transition: background 0.15s;
  }
  .notif-btn:hover { background: #f8f6f2; }

  .notif-dot {
    position: absolute; top: 4px; right: 4px;
    width: 8px; height: 8px;
    background: #e05c5c; border-radius: 50%;
    border: 1.5px solid #f0ede8;
  }

  /* ── DASHBOARD CHARTS ── */
  .donut-container { display: flex; align-items: center; gap: 2rem; }
  .donut-legend { display: flex; flex-direction: column; gap: 0.6rem; }
  .legend-item { display: flex; align-items: center; gap: 0.5rem; font-size: 0.82rem; color: #4a4a6a; }
  .legend-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }

  .bar-chart { display: flex; align-items: flex-end; gap: 8px; height: 100px; }
  .bar-col { display: flex; flex-direction: column; align-items: center; gap: 4px; flex: 1; }
  .bar-fill { width: 100%; border-radius: 4px 4px 0 0; transition: height 0.3s; cursor: pointer; }
  .bar-fill:hover { opacity: 0.8; }
  .bar-label { font-size: 0.65rem; color: #8a8a9a; }
`;
document.head.appendChild(style);

// ── DATA ────────────────────────────────────────────────────────────────────
const INITIAL_RESIDENTS = [
  { id: 1, name: "Karim Benali", apt: "A101", phone: "06 12 34 56 78", email: "karim@email.com", status: "paid", avatar: "KB", color: "avatar-blue" },
  { id: 2, name: "Fatima Zahra", apt: "A102", phone: "06 23 45 67 89", email: "fatima@email.com", status: "paid", avatar: "FZ", color: "" },
  { id: 3, name: "Hassan Ouali", apt: "B201", phone: "06 34 56 78 90", email: "hassan@email.com", status: "unpaid", avatar: "HO", color: "avatar-red" },
  { id: 4, name: "Nadia Tazi", apt: "B202", phone: "06 45 67 89 01", email: "nadia@email.com", status: "paid", avatar: "NT", color: "avatar-green" },
  { id: 5, name: "Youssef Idrissi", apt: "C301", phone: "06 56 78 90 12", email: "youssef@email.com", status: "unpaid", avatar: "YI", color: "avatar-purple" },
  { id: 6, name: "Amina Chraibi", apt: "C302", phone: "06 67 89 01 23", email: "amina@email.com", status: "paid", avatar: "AC", color: "avatar-blue" },
  { id: 7, name: "Omar Bousetta", apt: "D401", phone: "06 78 90 12 34", email: "omar@email.com", status: "late", avatar: "OB", color: "" },
  { id: 8, name: "Laila Moussaoui", apt: "D402", phone: "06 89 01 23 45", email: "laila@email.com", status: "paid", avatar: "LM", color: "avatar-green" },
];

const INITIAL_EXPENSES = [
  { id: 1, desc: "Réparation ascenseur", amount: 1800, date: "2025-06-02", cat: "Maintenance", receipt: true },
  { id: 2, desc: "Nettoyage parties communes", amount: 450, date: "2025-06-05", cat: "Nettoyage", receipt: false },
  { id: 3, desc: "Ampoules + électricité", amount: 230, date: "2025-06-10", cat: "Électricité", receipt: true },
  { id: 4, desc: "Peinture hall entrée", amount: 750, date: "2025-05-28", cat: "Rénovation", receipt: true },
  { id: 5, desc: "Gardien — salaire juin", amount: 2000, date: "2025-06-01", cat: "Personnel", receipt: false },
];

const INITIAL_COMPLAINTS = [
  { id: 1, from: "Karim Benali", apt: "A101", subject: "Bruit de voisin", desc: "Bruit excessif la nuit au 3ème étage.", date: "2025-06-11", status: "open", priority: "high" },
  { id: 2, from: "Hassan Ouali", apt: "B201", subject: "Fuite d'eau", desc: "Fuite dans le plafond de ma salle de bain.", date: "2025-06-09", status: "in-progress", priority: "high" },
  { id: 3, from: "Nadia Tazi", apt: "B202", subject: "Ascenseur en panne", desc: "L'ascenseur est en panne depuis 2 jours.", date: "2025-06-08", status: "resolved", priority: "medium" },
  { id: 4, from: "Amina Chraibi", apt: "C302", subject: "Parking bloqué", desc: "Une voiture inconnue bloque ma place.", date: "2025-06-12", status: "open", priority: "low" },
];

const CHAT_CONTACTS = [
  { id: 1, name: "Karim Benali", apt: "A101", avatar: "KB", color: "avatar-blue", preview: "Bonjour, merci pour…", time: "10:32", unread: 0,
    messages: [
      { id: 1, text: "Bonjour Monsieur le syndic, je voulais vous confirmer que j'ai effectué mon paiement.", sent: false, time: "10:28" },
      { id: 2, text: "Bonjour Karim, merci pour la confirmation. Tout est bien enregistré.", sent: true, time: "10:30" },
      { id: 3, text: "Parfait, merci pour votre réactivité!", sent: false, time: "10:32" },
    ]
  },
  { id: 2, name: "Hassan Ouali", apt: "B201", avatar: "HO", color: "avatar-red", preview: "La fuite est toujours…", time: "09:15", unread: 2,
    messages: [
      { id: 1, text: "Bonjour, la fuite dans ma salle de bain empire. Quand est-ce que le plombier va intervenir?", sent: false, time: "09:10" },
      { id: 2, text: "Bonjour Hassan, le plombier est prévu pour demain matin entre 9h et 11h.", sent: true, time: "09:13" },
      { id: 3, text: "La fuite est toujours là et ça coule beaucoup. C'est urgent!", sent: false, time: "09:15" },
    ]
  },
  { id: 3, name: "Youssef Idrissi", apt: "C301", avatar: "YI", color: "avatar-purple", preview: "Je vais payer cette…", time: "Hier", unread: 0,
    messages: [
      { id: 1, text: "Monsieur le syndic, excusez le retard de paiement. Je vais payer cette semaine.", sent: false, time: "Hier" },
      { id: 2, text: "Bonjour Youssef, merci pour l'information. La cotisation est de 300 MAD.", sent: true, time: "Hier" },
    ]
  },
  { id: 4, name: "Nadia Tazi", apt: "B202", avatar: "NT", color: "avatar-green", preview: "Merci d'avoir réglé…", time: "Hier", unread: 0,
    messages: [
      { id: 1, text: "Bonjour, l'ascenseur fonctionne de nouveau, merci d'avoir réglé le problème rapidement.", sent: false, time: "Hier" },
      { id: 2, text: "Avec plaisir Nadia, n'hésitez pas à nous contacter si besoin.", sent: true, time: "Hier" },
    ]
  },
];

// ── HELPERS ─────────────────────────────────────────────────────────────────
const statusBadge = (s) => {
  if (s === "paid") return <span className="badge badge-green">✓ Payé</span>;
  if (s === "unpaid") return <span className="badge badge-red">✗ Impayé</span>;
  if (s === "late") return <span className="badge badge-yellow">⚠ Retard</span>;
  if (s === "open") return <span className="badge badge-red">Ouvert</span>;
  if (s === "in-progress") return <span className="badge badge-yellow">En cours</span>;
  if (s === "resolved") return <span className="badge badge-green">Résolu</span>;
  return null;
};

const priorityBadge = (p) => {
  if (p === "high") return <span className="badge badge-red">Urgent</span>;
  if (p === "medium") return <span className="badge badge-yellow">Moyen</span>;
  return <span className="badge badge-gray">Faible</span>;
};

const catColors = {
  Maintenance: "#4a90d9", Nettoyage: "#2da86e", Électricité: "#c9a84c",
  Rénovation: "#8b5cf6", Personnel: "#e05c5c"
};

// ── DASHBOARD ───────────────────────────────────────────────────────────────
function Dashboard({ residents, expenses, complaints }) {
  const paid = residents.filter(r => r.status === "paid").length;
  const unpaid = residents.filter(r => r.status !== "paid").length;
  const totalCollected = paid * 300;
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const balance = totalCollected - totalExpenses;
  const openComplaints = complaints.filter(c => c.status === "open").length;

  const months = ["Jan","Fév","Mar","Avr","Mai","Juin"];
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
            <div className="stat-card-value green">{totalCollected.toLocaleString()} <span style={{ fontSize: "1rem" }}>MAD</span></div>
            <div className="stat-card-change">{paid} paiements reçus</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Balance</div>
            <div className="stat-card-value gold">{balance.toLocaleString()} <span style={{ fontSize: "1rem" }}>MAD</span></div>
            <div className="stat-card-change" style={{ color: balance >= 0 ? "#2da86e" : "#e05c5c" }}>
              {balance >= 0 ? "↑ Positif" : "↓ Déficit"}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Réclamations</div>
            <div className="stat-card-value red">{openComplaints}</div>
            <div className="stat-card-change" style={{ color: "#e05c5c" }}>en attente</div>
          </div>
        </div>

        <div className="grid-2">
          {/* Payment donut */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Paiements ce mois</div>
            </div>
            <div className="card-body">
              <div className="donut-container">
                <svg width="100" height="100" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#f0ede8" strokeWidth="12"/>
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#2da86e" strokeWidth="12"
                    strokeDasharray={`${donutPaid * 2.39} ${(100 - donutPaid) * 2.39}`}
                    strokeDashoffset="59.7" strokeLinecap="round" transform="rotate(-90 50 50)"/>
                  <text x="50" y="50" textAnchor="middle" dominantBaseline="middle"
                    style={{ fontFamily: "Syne", fontWeight: 800, fontSize: "18px", fill: "#12111a" }}>
                    {donutPaid}%
                  </text>
                </svg>
                <div className="donut-legend">
                  <div className="legend-item"><div className="legend-dot" style={{ background: "#2da86e" }}></div>{paid} Payés</div>
                  <div className="legend-item"><div className="legend-dot" style={{ background: "#e05c5c" }}></div>{unpaid} Impayés</div>
                  <div style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "#8a8a9a" }}>
                    Objectif: {residents.length * 300} MAD
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "1.2rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "#8a8a9a", marginBottom: "0.4rem" }}>
                  <span>Progression</span><span>{totalCollected} / {residents.length * 300} MAD</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${donutPaid}%`, background: "linear-gradient(90deg, #2da86e, #7ddcaa)" }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Bar chart */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Historique des cotisations</div>
              <span className="badge badge-gray">6 mois</span>
            </div>
            <div className="card-body">
              <div className="bar-chart">
                {bars.map((v, i) => (
                  <div key={i} className="bar-col">
                    <div className="bar-fill" title={`${v} MAD`}
                      style={{ height: `${(v / maxBar) * 80}px`, background: i === 5 ? "linear-gradient(180deg,#c9a84c,#e8c97a)" : "#e8e4d9" }}></div>
                    <span className="bar-label">{months[i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent activity */}
        <div className="card" style={{ marginTop: "1.5rem" }}>
          <div className="card-header"><div className="card-title">Résidents — Statut rapide</div></div>
          <div className="table-wrap">
            <table>
              <thead><tr>
                <th>Résident</th><th>Appartement</th><th>Statut paiement</th><th>Contact</th>
              </tr></thead>
              <tbody>
                {residents.slice(0, 5).map(r => (
                  <tr key={r.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                        <div className={`avatar ${r.color}`}>{r.avatar}</div>
                        <span style={{ fontWeight: 500 }}>{r.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-gray">{r.apt}</span></td>
                    <td>{statusBadge(r.status)}</td>
                    <td style={{ fontFamily: "JetBrains Mono", fontSize: "0.78rem", color: "#6a6a7a" }}>{r.phone}</td>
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

// ── RESIDENTS ───────────────────────────────────────────────────────────────
function Residents({ residents, setResidents }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", apt: "", phone: "", email: "", status: "paid" });

  const avatarColors = ["", "avatar-blue", "avatar-green", "avatar-red", "avatar-purple"];

  const addResident = () => {
    if (!form.name || !form.apt) return;
    const initials = form.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
    const color = avatarColors[Math.floor(Math.random() * avatarColors.length)];
    setResidents([...residents, { id: Date.now(), ...form, avatar: initials, color }]);
    setForm({ name: "", apt: "", phone: "", email: "", status: "paid" });
    setShowModal(false);
  };

  const removeResident = (id) => setResidents(residents.filter(r => r.id !== id));

  const toggleStatus = (id) => {
    setResidents(residents.map(r => r.id === id
      ? { ...r, status: r.status === "paid" ? "unpaid" : "paid" }
      : r));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Copropriétaires</div>
          <div className="page-subtitle">{residents.length} résidents enregistrés</div>
        </div>
        <button className="btn btn-gold" onClick={() => setShowModal(true)}>+ Ajouter un résident</button>
      </div>
      <div className="page-content">
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead><tr>
                <th>Nom</th><th>Appartement</th><th>Téléphone</th><th>Email</th><th>Paiement</th><th>Actions</th>
              </tr></thead>
              <tbody>
                {residents.map(r => (
                  <tr key={r.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                        <div className={`avatar ${r.color}`}>{r.avatar}</div>
                        <span style={{ fontWeight: 600 }}>{r.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-blue">{r.apt}</span></td>
                    <td style={{ fontFamily: "JetBrains Mono", fontSize: "0.8rem" }}>{r.phone}</td>
                    <td style={{ color: "#6a6a7a", fontSize: "0.82rem" }}>{r.email}</td>
                    <td>{statusBadge(r.status)}</td>
                    <td>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button className="btn btn-outline btn-sm" onClick={() => toggleStatus(r.id)}>
                          {r.status === "paid" ? "Marquer impayé" : "Marquer payé"}
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => removeResident(r.id)}>✕</button>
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
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">Nouveau Résident</div>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Nom complet *</label>
                  <input className="form-input" placeholder="Karim Benali" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Appartement *</label>
                  <input className="form-input" placeholder="A101" value={form.apt} onChange={e => setForm({ ...form, apt: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Téléphone</label>
                <input className="form-input" placeholder="06 XX XX XX XX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" placeholder="email@exemple.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Statut paiement</label>
                <select className="form-input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  <option value="paid">Payé</option>
                  <option value="unpaid">Impayé</option>
                  <option value="late">En retard</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="btn btn-gold" onClick={addResident}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── PAYMENTS ─────────────────────────────────────────────────────────────────
function Payments({ residents, setResidents }) {
  const paid = residents.filter(r => r.status === "paid");
  const unpaid = residents.filter(r => r.status !== "paid");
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
                <div className="progress-fill" style={{ width: `${Math.round(paid.length / residents.length * 100)}%`, background: "#2da86e" }}></div>
              </div>
            </div>
          </div>
          <div className="unpaid-card">
            <div className="payment-card-title">À Collecter</div>
            <div className="payment-card-amount">{(unpaid.length * cotisation).toLocaleString()} MAD</div>
            <div className="payment-card-count">{unpaid.length} résidents n'ont pas payé</div>
            <div style={{ marginTop: "1rem" }}>
              <div className="progress-bar" style={{ background: "rgba(255,255,255,0.1)" }}>
                <div className="progress-fill" style={{ width: `${Math.round(unpaid.length / residents.length * 100)}%`, background: "#e05c5c" }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Paid */}
        <div className="card" style={{ marginBottom: "1.5rem" }}>
          <div className="card-header">
            <div className="card-title" style={{ color: "#2da86e" }}>✓ Résidents Payés ({paid.length})</div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Résident</th><th>Appartement</th><th>Montant</th><th>Statut</th><th>Action</th></tr></thead>
              <tbody>
                {paid.length === 0
                  ? <tr><td colSpan={5}><div className="empty-state"><div className="empty-icon">💸</div><div className="empty-title">Aucun paiement reçu</div></div></td></tr>
                  : paid.map(r => (
                    <tr key={r.id}>
                      <td><div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}><div className={`avatar ${r.color}`}>{r.avatar}</div><span style={{ fontWeight: 600 }}>{r.name}</span></div></td>
                      <td><span className="badge badge-blue">{r.apt}</span></td>
                      <td><span style={{ fontFamily: "JetBrains Mono", fontWeight: 600, color: "#2da86e" }}>{cotisation} MAD</span></td>
                      <td>{statusBadge("paid")}</td>
                      <td><button className="btn btn-outline btn-sm" onClick={() => setResidents(residents.map(x => x.id === r.id ? { ...x, status: "unpaid" } : x))}>Annuler</button></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Unpaid */}
        <div className="card">
          <div className="card-header">
            <div className="card-title" style={{ color: "#e05c5c" }}>✗ Résidents Impayés ({unpaid.length})</div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Résident</th><th>Appartement</th><th>Montant dû</th><th>Statut</th><th>Action</th></tr></thead>
              <tbody>
                {unpaid.length === 0
                  ? <tr><td colSpan={5}><div className="empty-state"><div className="empty-icon">🎉</div><div className="empty-title">Tout le monde a payé!</div></div></td></tr>
                  : unpaid.map(r => (
                    <tr key={r.id}>
                      <td><div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}><div className={`avatar ${r.color}`}>{r.avatar}</div><span style={{ fontWeight: 600 }}>{r.name}</span></div></td>
                      <td><span className="badge badge-blue">{r.apt}</span></td>
                      <td><span style={{ fontFamily: "JetBrains Mono", fontWeight: 600, color: "#e05c5c" }}>{cotisation} MAD</span></td>
                      <td>{statusBadge(r.status)}</td>
                      <td><button className="btn btn-gold btn-sm" onClick={() => setResidents(residents.map(x => x.id === r.id ? { ...x, status: "paid" } : x))}>Marquer payé ✓</button></td>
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

// ── EXPENSES ─────────────────────────────────────────────────────────────────
function Expenses({ expenses, setExpenses }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ desc: "", amount: "", date: "", cat: "Maintenance", receipt: false });

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  const addExpense = () => {
    if (!form.desc || !form.amount || !form.date) return;
    setExpenses([{ id: Date.now(), ...form, amount: parseFloat(form.amount) }, ...expenses]);
    setForm({ desc: "", amount: "", date: "", cat: "Maintenance", receipt: false });
    setShowModal(false);
  };

  const removeExpense = (id) => setExpenses(expenses.filter(e => e.id !== id));

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Dépenses</div>
          <div className="page-subtitle">Total ce mois: <strong style={{ color: "#e05c5c" }}>{total.toLocaleString()} MAD</strong></div>
        </div>
        <button className="btn btn-gold" onClick={() => setShowModal(true)}>+ Ajouter dépense</button>
      </div>
      <div className="page-content">

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead><tr>
                <th>Description</th><th>Catégorie</th><th>Date</th><th>Montant</th><th>Facture</th><th>Action</th>
              </tr></thead>
              <tbody>
                {expenses.map(e => (
                  <tr key={e.id}>
                    <td style={{ fontWeight: 500 }}>{e.desc}</td>
                    <td>
                      <span className="badge" style={{ background: `${catColors[e.cat]}22`, color: catColors[e.cat] }}>
                        {e.cat}
                      </span>
                    </td>
                    <td style={{ fontFamily: "JetBrains Mono", fontSize: "0.78rem", color: "#6a6a7a" }}>{e.date}</td>
                    <td><span style={{ fontFamily: "JetBrains Mono", fontWeight: 700, color: "#e05c5c" }}>{e.amount.toLocaleString()} MAD</span></td>
                    <td>
                      {e.receipt
                        ? <span className="badge badge-green">📎 Oui</span>
                        : <span className="badge badge-gray">Non</span>}
                    </td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => removeExpense(e.id)}>Supprimer</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ padding: "1rem 1.5rem", borderTop: "2px solid #f0ede8", display: "flex", justifyContent: "flex-end" }}>
            <span style={{ fontFamily: "JetBrains Mono", fontSize: "0.9rem", fontWeight: 700, color: "#e05c5c" }}>
              Total: {total.toLocaleString()} MAD
            </span>
          </div>
        </div>

      </div>

      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">Nouvelle Dépense</div>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Description *</label>
                <input className="form-input" placeholder="Ex: Réparation ascenseur" value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Montant (MAD) *</label>
                  <input className="form-input" type="number" placeholder="0" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Date *</label>
                  <input className="form-input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Catégorie</label>
                <select className="form-input" value={form.cat} onChange={e => setForm({ ...form, cat: e.target.value })}>
                  {Object.keys(catColors).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                <input type="checkbox" id="receipt" checked={form.receipt} onChange={e => setForm({ ...form, receipt: e.target.checked })} style={{ width: "16px", height: "16px", accentColor: "#c9a84c" }} />
                <label htmlFor="receipt" className="form-label" style={{ marginBottom: 0, cursor: "pointer" }}>Facture disponible</label>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="btn btn-gold" onClick={addExpense}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── COMPLAINTS ───────────────────────────────────────────────────────────────
function Complaints({ complaints, setComplaints }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ from: "", apt: "", subject: "", desc: "", priority: "medium" });

  const addComplaint = () => {
    if (!form.from || !form.subject) return;
    const initials = form.from.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
    setComplaints([{
      id: Date.now(), ...form,
      date: new Date().toISOString().split("T")[0],
      status: "open",
      avatar: initials
    }, ...complaints]);
    setForm({ from: "", apt: "", subject: "", desc: "", priority: "medium" });
    setShowModal(false);
  };

  const updateStatus = (id, status) => setComplaints(complaints.map(c => c.id === id ? { ...c, status } : c));

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Réclamations</div>
          <div className="page-subtitle">{complaints.filter(c => c.status === "open").length} ouvertes · {complaints.filter(c => c.status === "in-progress").length} en cours</div>
        </div>
        <button className="btn btn-gold" onClick={() => setShowModal(true)}>+ Nouvelle réclamation</button>
      </div>
      <div className="page-content">

        {complaints.map(c => (
          <div key={c.id} className="complaint-card">
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", marginBottom: "0.7rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                <div className="avatar avatar-blue">{c.avatar || c.from?.slice(0,2).toUpperCase()}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "#12111a" }}>{c.subject}</div>
                  <div style={{ fontSize: "0.75rem", color: "#8a8a9a" }}>{c.from} · Apt {c.apt} · {c.date}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
                {priorityBadge(c.priority)}
                {statusBadge(c.status)}
              </div>
            </div>
            <p style={{ fontSize: "0.87rem", color: "#4a4a6a", lineHeight: 1.6, marginBottom: "1rem" }}>{c.desc}</p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {c.status !== "in-progress" && c.status !== "resolved" &&
                <button className="btn btn-outline btn-sm" onClick={() => updateStatus(c.id, "in-progress")}>▶ En cours</button>}
              {c.status !== "resolved" &&
                <button className="btn btn-sm" style={{ background: "rgba(45,168,110,0.1)", color: "#2da86e", border: "1px solid rgba(45,168,110,0.2)" }} onClick={() => updateStatus(c.id, "resolved")}>✓ Résoudre</button>}
              {c.status === "resolved" &&
                <button className="btn btn-outline btn-sm" onClick={() => updateStatus(c.id, "open")}>↩ Rouvrir</button>}
            </div>
          </div>
        ))}

        {complaints.length === 0 && (
          <div className="card"><div className="empty-state"><div className="empty-icon">🏠</div><div className="empty-title">Aucune réclamation</div><p>L'immeuble est au calme!</p></div></div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">Nouvelle Réclamation</div>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Nom du résident *</label>
                  <input className="form-input" placeholder="Karim Benali" value={form.from} onChange={e => setForm({ ...form, from: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Appartement</label>
                  <input className="form-input" placeholder="A101" value={form.apt} onChange={e => setForm({ ...form, apt: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Sujet *</label>
                <input className="form-input" placeholder="Ex: Fuite d'eau" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-input" placeholder="Décrivez le problème..." value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Priorité</label>
                <select className="form-input" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                  <option value="high">Urgent</option>
                  <option value="medium">Moyen</option>
                  <option value="low">Faible</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="btn btn-gold" onClick={addComplaint}>Soumettre</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── COMMUNICATION ─────────────────────────────────────────────────────────────
function Communication() {
  const [contacts, setContacts] = useState(CHAT_CONTACTS);
  const [activeId, setActiveId] = useState(CHAT_CONTACTS[0].id);
  const [input, setInput] = useState("");

  const active = contacts.find(c => c.id === activeId);

  const sendMessage = () => {
    if (!input.trim()) return;
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
    setContacts(contacts.map(c =>
      c.id === activeId
        ? { ...c, messages: [...c.messages, { id: Date.now(), text: input.trim(), sent: true, time }], preview: input.trim() }
        : c
    ));
    setInput("");
  };

  const handleKey = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Communication</div>
          <div className="page-subtitle">Messagerie directe avec les résidents</div>
        </div>
      </div>
      <div className="page-content">
        <div className="card">
          <div className="chat-layout">
            {/* Contact list */}
            <div className="chat-list">
              <div style={{ padding: "0.8rem 1rem", borderBottom: "1px solid #f0ede8" }}>
                <input className="form-input" placeholder="🔍 Rechercher..." style={{ fontSize: "0.8rem", padding: "0.4rem 0.8rem" }} />
              </div>
              {contacts.map(c => (
                <div key={c.id} className={`chat-item ${c.id === activeId ? "active" : ""}`}
                  onClick={() => {
                    setActiveId(c.id);
                    setContacts(contacts.map(x => x.id === c.id ? { ...x, unread: 0 } : x));
                  }}>
                  <div className={`avatar ${c.color}`} style={{ width: 38, height: 38, fontSize: "0.8rem" }}>{c.avatar}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="chat-name">{c.name}</span>
                      <span style={{ fontSize: "0.65rem", color: "#b0b0c0" }}>{c.time}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                      <span className="chat-preview">{c.preview}</span>
                      {c.unread > 0 && <span style={{ background: "#e05c5c", color: "#fff", borderRadius: "10px", fontSize: "0.6rem", padding: "1px 5px", fontWeight: 700, flexShrink: 0 }}>{c.unread}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat window */}
            <div className="chat-window">
              <div className="chat-header">
                <div className={`avatar ${active.color}`} style={{ width: 38, height: 38, fontSize: "0.8rem" }}>{active.avatar}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{active.name}</div>
                  <div style={{ fontSize: "0.72rem", color: "#8a8a9a" }}>Apt {active.apt}</div>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", gap: "0.5rem" }}>
                  <button className="btn btn-outline btn-sm">📞 Appeler</button>
                  <button className="btn btn-outline btn-sm">📋 Voir dossier</button>
                </div>
              </div>

              <div className="chat-messages">
                {active.messages.map(m => (
                  <div key={m.id}>
                    <div className={`message ${m.sent ? "sent" : "received"}`}>
                      {m.text}
                      <div className="message-time">{m.time}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="chat-input-bar">
                <input className="chat-input" placeholder="Écrire un message..."
                  value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey} />
                <button className="send-btn" onClick={sendMessage}>➤</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [residents, setResidents] = useState(INITIAL_RESIDENTS);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [complaints, setComplaints] = useState(INITIAL_COMPLAINTS);

  const unpaidCount = residents.filter(r => r.status !== "paid").length;
  const openComplaints = complaints.filter(c => c.status === "open").length;

  const navItems = [
    { id: "dashboard", label: "Tableau de bord", icon: "▦" },
    { id: "residents", label: "Copropriétaires", icon: "👥" },
    { id: "payments", label: "Cotisations", icon: "💳", badge: unpaidCount > 0 ? unpaidCount : null },
    { id: "expenses", label: "Dépenses", icon: "📊" },
    { id: "complaints", label: "Réclamations", icon: "📣", badge: openComplaints > 0 ? openComplaints : null },
    { id: "communication", label: "Communication", icon: "💬", badge: "2", badgeClass: "gold" },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-text">Syndic<span>Pro</span></div>
          <div className="logo-sub">Gestion Immobilière</div>
        </div>

        <div className="sidebar-building">
          <div className="building-label">Immeuble actif</div>
          <div className="building-name">Résidence Al Wifaq</div>
          <div className="building-meta">Marrakech · {residents.length} appartements</div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Navigation</div>
          {navItems.map(item => (
            <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`}
              onClick={() => setPage(item.id)}>
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {item.badge && <span className={`nav-badge ${item.badgeClass || ""}`}>{item.badge}</span>}
            </button>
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

      <main className="main">
        <div className="topbar">
          <div className="topbar-date">
            {new Date().toLocaleDateString("fr-MA", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </div>
          <button className="notif-btn">
            🔔
            <div className="notif-dot"></div>
          </button>
          <button className="btn btn-outline btn-sm">⚙ Paramètres</button>
        </div>

        {page === "dashboard" && <Dashboard residents={residents} expenses={expenses} complaints={complaints} />}
        {page === "residents" && <Residents residents={residents} setResidents={setResidents} />}
        {page === "payments" && <Payments residents={residents} setResidents={setResidents} />}
        {page === "expenses" && <Expenses expenses={expenses} setExpenses={setExpenses} />}
        {page === "complaints" && <Complaints complaints={complaints} setComplaints={setComplaints} />}
        {page === "communication" && <Communication />}
      </main>
    </div>
  );
}
