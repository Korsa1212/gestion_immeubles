import React from "react";

export const statusBadge = (s) => {
  if (s === "paid") return <span className="badge badge-green">✓ Payé</span>;
  if (s === "unpaid") return <span className="badge badge-red">✗ Impayé</span>;
  if (s === "late") return <span className="badge badge-yellow">⚠ Retard</span>;
  if (s === "open") return <span className="badge badge-red">Ouvert</span>;
  if (s === "in-progress") return <span className="badge badge-yellow">En cours</span>;
  if (s === "resolved") return <span className="badge badge-green">Résolu</span>;
  return null;
};

export const priorityBadge = (p) => {
  if (p === "high") return <span className="badge badge-red">Urgent</span>;
  if (p === "medium") return <span className="badge badge-yellow">Moyen</span>;
  return <span className="badge badge-gray">Faible</span>;
};
