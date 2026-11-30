import React from "react";

function TransactionHistory({ entries = [], limit, onDeleteEntry }) {
  const visibleEntries = limit ? entries.slice(0, limit) : entries;

  return (
    <section className="ledger-panel">
      <div className="ledger-panel-heading">
        <h2>Transaction History</h2>
        <p>Sales and journal entries recorded in the ledger.</p>
      </div>

      <div className="ledger-table-wrap">
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Source</th>
              <th>Inventory Product</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {visibleEntries.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.date}</td>
                <td>{entry.description}</td>
                <td>{entry.source}</td>
                <td>{entry.inventoryProductName || "-"}</td>
                <td>
                  PHP {Number(entry.amount || 0).toLocaleString("en-PH", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </td>
                <td>
                  <button
                    type="button"
                    className="ledger-delete-button"
                    onClick={() => onDeleteEntry?.(entry)}
                    aria-label={`Delete ${entry.description || "transaction"}`}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {visibleEntries.length === 0 && (
              <tr>
                <td colSpan="6" className="ledger-empty">
                  No ledger transactions yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default TransactionHistory;
