import { useState } from "react";
import SummaryCard from "./components/SummaryCard";
import TransactionTable from "./components/TransactionTable";
import Insights from "./components/Insights";

function App() {
  const [role, setRole] = useState("Viewer");

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>Finance Dashboard</h1>

      {/* Role Switch */}
      <div style={{ marginBottom: "20px" }}>
        <label>Role: </label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option>Viewer</option>
          <option>Admin</option>
        </select>
      </div>

      {/* Cards */}
      <div style={{ display: "flex", gap: "20px" }}>
        <SummaryCard title="Total Balance" amount="₹50,000" />
        <SummaryCard title="Income" amount="₹80,000" />
        <SummaryCard title="Expenses" amount="₹30,000" />
      </div>

      {/* Table */}
      <TransactionTable role={role} />

      {/* Insights */}
      <Insights />
    </div>
  );
}

export default App;