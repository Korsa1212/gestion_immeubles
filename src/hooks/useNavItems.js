import { useMemo } from "react";

export function useNavItems({ unpaidCount, openComplaints }) {
  return useMemo(
    () => [
      { id: "dashboard", label: "Tableau de bord", icon: "▦", to: "/dashboard" },
      { id: "residents", label: "Copropriétaires", icon: "👥", to: "/residents" },
      {
        id: "payments",
        label: "Cotisations",
        icon: "💳",
        to: "/payments",
        badge: unpaidCount > 0 ? unpaidCount : null,
      },
      { id: "expenses", label: "Dépenses", icon: "📊", to: "/expenses" },
      {
        id: "complaints",
        label: "Réclamations",
        icon: "📣",
        to: "/complaints",
        badge: openComplaints > 0 ? openComplaints : null,
      },
      {
        id: "communication",
        label: "Communication",
        icon: "💬",
        to: "/communication",
        badge: "2",
        badgeClass: "gold",
      },
    ],
    [unpaidCount, openComplaints]
  );
}
