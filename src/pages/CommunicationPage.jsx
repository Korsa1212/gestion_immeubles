import { useState } from "react";

import { CHAT_CONTACTS } from "../data/initialData.js";

export default function CommunicationPage() {
  const [contacts, setContacts] = useState(CHAT_CONTACTS);
  const [activeId, setActiveId] = useState(CHAT_CONTACTS[0].id);
  const [input, setInput] = useState("");

  const active = contacts.find((c) => c.id === activeId);

  const sendMessage = () => {
    if (!input.trim()) return;
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
    setContacts(
      contacts.map((c) =>
        c.id === activeId
          ? {
              ...c,
              messages: [...c.messages, { id: Date.now(), text: input.trim(), sent: true, time }],
              preview: input.trim(),
            }
          : c
      )
    );
    setInput("");
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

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
            <div className="chat-list">
              <div style={{ padding: "0.8rem 1rem", borderBottom: "1px solid #f0ede8" }}>
                <input
                  className="form-input"
                  placeholder="🔍 Rechercher..."
                  style={{ fontSize: "0.8rem", padding: "0.4rem 0.8rem" }}
                />
              </div>
              {contacts.map((c) => (
                <div
                  key={c.id}
                  className={`chat-item ${c.id === activeId ? "active" : ""}`}
                  onClick={() => {
                    setActiveId(c.id);
                    setContacts(contacts.map((x) => (x.id === c.id ? { ...x, unread: 0 } : x)));
                  }}
                >
                  <div className={`avatar ${c.color}`} style={{ width: 38, height: 38, fontSize: "0.8rem" }}>
                    {c.avatar}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="chat-name">{c.name}</span>
                      <span style={{ fontSize: "0.65rem", color: "#b0b0c0" }}>{c.time}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                      <span className="chat-preview">{c.preview}</span>
                      {c.unread > 0 && (
                        <span
                          style={{
                            background: "#e05c5c",
                            color: "#fff",
                            borderRadius: "10px",
                            fontSize: "0.6rem",
                            padding: "1px 5px",
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {c.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="chat-window">
              <div className="chat-header">
                <div className={`avatar ${active.color}`} style={{ width: 38, height: 38, fontSize: "0.8rem" }}>
                  {active.avatar}
                </div>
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
                {active.messages.map((m) => (
                  <div key={m.id}>
                    <div className={`message ${m.sent ? "sent" : "received"}`}>
                      {m.text}
                      <div className="message-time">{m.time}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="chat-input-bar">
                <input
                  className="chat-input"
                  placeholder="Écrire un message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                />
                <button className="send-btn" onClick={sendMessage}>
                  ➤
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
