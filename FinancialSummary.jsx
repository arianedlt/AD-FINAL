function FinancialSummary({ activeTab, records }) {
  const total = records.reduce((sum, record) => {
    if (
      activeTab === "Capital" &&
      record.category === "Owner's Withdrawal"
    ) {
      return sum - Number(record.amount);
    }

    return sum + Number(record.amount);
  }, 0);

  return (
    <div className="financial-summary">
      <div className="summary-card">
        <p>Total {activeTab}</p>
        <h2>
          ₱{total.toLocaleString("en-PH", {
            minimumFractionDigits: 2
          })}
        </h2>
      </div>

      <div className="summary-card">
        <p>Total Records</p>
        <h2>{records.length}</h2>
      </div>
    </div>
  );
}

export default FinancialSummary;
