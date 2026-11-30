import React from "react";

const formatMoney = (amount) =>
  "PHP " + Number(amount || 0).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

function TrialBalanceReport({ accounts = [], balances = {} }) {
  const totalDebit = accounts.reduce(
    (sum, account) => sum + Number(balances[account.id]?.debit || 0),
    0
  );
  const totalCredit = accounts.reduce(
    (sum, account) => sum + Number(balances[account.id]?.credit || 0),
    0
  );
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.005;

  return (
    <section className="reports-panel">
      <div className="reports-panel-heading">
        <h2>Trial Balance Report</h2>
        <p>Check that total debit balances equal total credit balances.</p>
      </div>

      <div className="reports-table-wrap">
        <table className="reports-table">
          <thead>
            <tr>
              <th>Account</th>
              <th>Debit</th>
              <th>Credit</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => (
              <tr key={account.id}>
                <td>{account.code} - {account.name}</td>
                <td>{formatMoney(balances[account.id]?.debit)}</td>
                <td>{formatMoney(balances[account.id]?.credit)}</td>
              </tr>
            ))}
            <tr className="reports-total-row">
              <th>Total</th>
              <th>{formatMoney(totalDebit)}</th>
              <th>{formatMoney(totalCredit)}</th>
            </tr>
          </tbody>
        </table>
      </div>

      <p className={isBalanced ? "reports-status is-balanced" : "reports-status is-unbalanced"}>
        {isBalanced ? "Balanced" : "Not balanced"}
      </p>
    </section>
  );
}

export default TrialBalanceReport;
