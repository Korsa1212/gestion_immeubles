import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import { useNavItems } from "./hooks/useNavItems.js";

import { INITIAL_COMPLAINTS, INITIAL_EXPENSES, INITIAL_RESIDENTS } from "./data/initialData.js";

import DashboardPage from "./pages/DashboardPage.jsx";
import ResidentsPage from "./pages/ResidentsPage.jsx";
import PaymentsPage from "./pages/PaymentsPage.jsx";
import ExpensesPage from "./pages/ExpensesPage.jsx";
import ComplaintsPage from "./pages/ComplaintsPage.jsx";
import CommunicationPage from "./pages/CommunicationPage.jsx";

export default function AppRouter() {
  const [residents, setResidents] = useState(INITIAL_RESIDENTS);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [complaints, setComplaints] = useState(INITIAL_COMPLAINTS);

  const unpaidCount = residents.filter((r) => r.status !== "paid").length;
  const openComplaints = complaints.filter((c) => c.status === "open").length;

  const navItems = useNavItems({ unpaidCount, openComplaints });

  return (
    <div className="app-shell">
      <Sidebar navItems={navItems} residentsCount={residents.length} />

      <main className="main">
        <Topbar />

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={<DashboardPage residents={residents} expenses={expenses} complaints={complaints} />}
          />
          <Route
            path="/residents"
            element={<ResidentsPage residents={residents} setResidents={setResidents} />}
          />
          <Route
            path="/payments"
            element={<PaymentsPage residents={residents} setResidents={setResidents} />}
          />
          <Route
            path="/expenses"
            element={<ExpensesPage expenses={expenses} setExpenses={setExpenses} />}
          />
          <Route
            path="/complaints"
            element={<ComplaintsPage complaints={complaints} setComplaints={setComplaints} />}
          />
          <Route path="/communication" element={<CommunicationPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}
