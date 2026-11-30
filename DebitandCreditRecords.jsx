import React from "react";

function DebitandCreditRecords({ entries = [], accounts = [] }) {
  const accountName = (accountId) =>
    accounts.find((account) => account.id === accountId)?.name || "Unknown account";

  const formatAmount = (amount) =>
    "PHP " + Number(amount || 0).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  return (
    <section className="ledger-panel">
      <div className="ledger-panel-heading">
        <h2>Debit and Credit Records</h2>
        <p>Each entry records equal debit and credit amounts.</p>
      </div>

      <div className="ledger-table-wrap">
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Debit Account</th>
              <th>Debit</th>
              <th>Credit Account</th>
              <th>Credit</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.date}</td>
                <td>{entry.description}</td>
                <td>{accountName(entry.debitAccountId)}</td>
                <td>{formatAmount(entry.amount)}</td>
                <td>{accountName(entry.creditAccountId)}</td>
                <td>{formatAmount(entry.amount)}</td>
              </tr>
            ))}
            {entries.length === 0 && (
              <tr>
                <td colSpan="6" className="ledger-empty">
                  No debit or credit records yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default DebitandCreditRecords;
