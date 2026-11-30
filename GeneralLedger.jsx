import React from "react";

function GeneralLedger({ accounts = [], entries = [] }) {
  const formatAmount = (amount) =>
    "PHP " + Number(amount || 0).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  return (
    <section className="ledger-panel">
      <div className="ledger-panel-heading">
        <h2>General Ledger</h2>
        <p>Journal entries grouped by account.</p>
      </div>

      {accounts.map((account) => {
        const accountEntries = entries
          .filter(
            (entry) =>
              entry.debitAccountId === account.id ||
              entry.creditAccountId === account.id
          )
          .slice()
          .sort((a, b) => String(a.date).localeCompare(String(b.date)));

        let runningBalance = 0;

        return (
          <div className="ledger-account-section" key={account.id}>
            <h3>{account.code} - {account.name}</h3>
            <div className="ledger-table-wrap">
              <table className="ledger-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Debit</th>
                    <th>Credit</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {accountEntries.map((entry) => {
                    const debit =
                      entry.debitAccountId === account.id
                        ? Number(entry.amount || 0)
                        : 0;
                    const credit =
                      entry.creditAccountId === account.id
                        ? Number(entry.amount || 0)
                        : 0;
                    runningBalance += debit - credit;

                    return (
                      <tr key={entry.id}>
                        <td>{entry.date}</td>
                        <td>{entry.description}</td>
                        <td>{debit ? formatAmount(debit) : "-"}</td>
                        <td>{credit ? formatAmount(credit) : "-"}</td>
                        <td>
                          {formatAmount(Math.abs(runningBalance))}
                          {runningBalance < 0 ? " Cr" : " Dr"}
                        </td>
                      </tr>
                    );
                  })}
                  {accountEntries.length === 0 && (
                    <tr>
                      <td colSpan="5" className="ledger-empty">
                        No entries for this account.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default GeneralLedger;
