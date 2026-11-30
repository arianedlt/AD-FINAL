import React from "react";

const formatMoney = (amount) =>
  "PHP " +
  Number(amount || 0).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

function CashFlowStatement({ entries = [] }) {
  const cashEntries = entries.filter(
    (entry) => entry.debitAccountId === "cash" || entry.creditAccountId === "cash"
  );
  const inflows = cashEntries
    .filter((entry) => entry.debitAccountId === "cash")
    .reduce((sum, entry) => sum + Number(entry.amount || 0), 0);
  const outflows = cashEntries
    .filter((entry) => entry.creditAccountId === "cash")
    .reduce((sum, entry) => sum + Number(entry.amount || 0), 0);

  return (
    <section className="reports-panel">
      <div className="reports-panel-heading">
        <h2>Cash Flow Statement</h2>
        <p>Cash receipts and payments from the selected date range.</p>
      </div>
      <div className="reports-statement">
        <div className="reports-line">
          <span>Cash Inflows</span>
          <strong>{formatMoney(inflows)}</strong>
        </div>
        <div className="reports-line">
          <span>Cash Outflows</span>
          <strong>{formatMoney(outflows)}</strong>
        </div>
        <div className="reports-net-income">
          <span>Net Cash Flow</span>
          <strong>{formatMoney(inflows - outflows)}</strong>
        </div>
      </div>
      <div className="reports-table-wrap">
        <table className="reports-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Cash In</th>
              <th>Cash Out</th>
            </tr>
          </thead>
          <tbody>
            {cashEntries.length > 0 ? (
              cashEntries.map((entry, index) => (
                <tr key={entry.id || `${entry.date}-${index}`}>
                  <td>{entry.date || "—"}</td>
                  <td>{entry.description || "Entry"}</td>
                  <td>
                    {entry.debitAccountId === "cash"
                      ? formatMoney(entry.amount)
                      : "—"}
                  </td>
                  <td>
                    {entry.creditAccountId === "cash"
                      ? formatMoney(entry.amount)
                      : "—"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="reports-empty">
                  No cash entries in this date range.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default CashFlowStatement;
