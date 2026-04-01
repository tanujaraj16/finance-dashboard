function SummaryCard({ title, amount }) {
  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid gray",
        borderRadius: "10px",
        width: "200px",
      }}
    >
      <h3>{title}</h3>
      <p>{amount}</p>
    </div>
  );
}

export default SummaryCard;