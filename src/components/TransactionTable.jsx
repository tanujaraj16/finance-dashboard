import { useState } from "react";

function TransactionTable({ role }) {
  const [filter, setFilter] = useState("All");

  const transactions = [
    { id: 1, date: "2026-04-01", amount: 2000, category: "Food", type: "Expense" },
    { id: 2, date: "2026-04-02", amount: 5000, category: "Salary", type: "Income" },
    { id: 3, date: "2026-04-03", amount: 1500, category: "Travel", type: "Expense" },
  ];

  const filteredData =
    filter === "All"
      ? transactions
      : transactions.filter((t) => t.type === filter);

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Transactions</h2>

      {/* Filter */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: "10px", padding: "5px" }}
      >
        <option>All</option>
        <option>Income</option>
        <option>Expense</option>
      </select>

      {/* Admin Button */}
      {role === "Admin" && (
        <button style={{ marginLeft: "10px", padding: "5px 10px" }}>
          Add Transaction
        </button>
      )}

      <table border="1" cellPadding="10" style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>₹{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;