function Insights() {
  const transactions = [
    { amount: 2000, category: "Food", type: "Expense" },
    { amount: 5000, category: "Salary", type: "Income" },
    { amount: 1500, category: "Travel", type: "Expense" },
  ];

  // Find highest expense category
  const expenseTransactions = transactions.filter(t => t.type === "Expense");

  let highest = expenseTransactions[0];

  expenseTransactions.forEach(t => {
    if (t.amount > highest.amount) {
      highest = t;
    }
  });

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Insights</h2>

      <div style={{
        padding: "15px",
        border: "1px solid gray",
        borderRadius: "10px",
        width: "300px",
        marginTop: "10px"
      }}>
        <p>Highest Spending Category:</p>
        <strong>{highest.category} (₹{highest.amount})</strong>
      </div>
    </div>
  );
}

export default Insights;