import React from "react";

function AccountBalances({ accounts = [], balances = {} }) {
  const formatAmount = (amount) =>
    "PHP " + Number(amount || 0).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  return (
    <section className="ledger-panel">
      <div className="ledger-panel-heading">
        <h2>Account Balances</h2>
        <p>Current debit and credit balances by account.</p>
      </div>

      <div className="ledger-table-wrap">
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Account</th>
              <th>Type</th>
              <th>Debit Balance</th>
              <th>Credit Balance</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => {
              const balance = balances[account.id] || {};
              return (
                <tr key={account.id}>
                  <td>{account.code}</td>
                  <td>{account.name}</td>
                  <td>{account.type}</td>
                  <td>{formatAmount(balance.debit)}</td>
                  <td>{formatAmount(balance.credit)}</td>
                </tr>
              );
            })}
            {accounts.length === 0 && (
              <tr>
                <td colSpan="5" className="ledger-empty">
                  No accounts available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AccountBalances;
