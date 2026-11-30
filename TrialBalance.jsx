import React from "react";

function TrialBalance({ accounts = [], balances = {} }) {
  const formatAmount = (amount) =>
    "PHP " + Number(amount || 0).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  const totalDebits = accounts.reduce(
    (sum, account) => sum + Number(balances[account.id]?.debit || 0),
    0
  );
  const totalCredits = accounts.reduce(
    (sum, account) => sum + Number(balances[account.id]?.credit || 0),
    0
  );

  return (
    <section className="ledger-panel">
      <div className="ledger-panel-heading">
        <h2>Trial Balance</h2>
        <p>Debit balances should equal credit balances.</p>
      </div>

      <div className="ledger-table-wrap">
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Account</th>
              <th>Debit</th>
              <th>Credit</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => {
              const balance = balances[account.id] || {};
              return (
                <tr key={account.id}>
                  <td>{account.code} - {account.name}</td>
                  <td>{formatAmount(balance.debit)}</td>
                  <td>{formatAmount(balance.credit)}</td>
                </tr>
              );
            })}
            <tr className="ledger-total-row">
              <th>Total</th>
              <th>{formatAmount(totalDebits)}</th>
              <th>{formatAmount(totalCredits)}</th>
            </tr>
          </tbody>
        </table>
      </div>

      <p className={
        Math.abs(totalDebits - totalCredits) < 0.005
          ? "ledger-balance-status is-balanced"
          : "ledger-balance-status is-unbalanced"
      }>
        {Math.abs(totalDebits - totalCredits) < 0.005
          ? "Balanced"
          : "Not balanced"}
      </p>
    </section>
  );
}

export default TrialBalance;
