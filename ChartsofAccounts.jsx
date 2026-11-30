import React from "react";

function ChartsofAccounts({ accounts = [] }) {
  return (
    <section className="ledger-panel">
      <div className="ledger-panel-heading">
        <h2>Chart of Accounts</h2>
        <p>Accounts used to organize ledger entries.</p>
      </div>

      <div className="ledger-account-grid">
        {accounts.map((account) => (
          <article className="ledger-account-card" key={account.id}>
            <span className="ledger-account-code">{account.code}</span>
            <h3>{account.name}</h3>
            <p>{account.type}</p>
            <small>Normal balance: {account.normalBalance}</small>
          </article>
        ))}
        {accounts.length === 0 && (
          <p className="ledger-empty">No accounts available.</p>
        )}
      </div>
    </section>
  );
}

export default ChartsofAccounts;
