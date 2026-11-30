import React from "react";

const formatMoney = (amount) =>
  "PHP " +
  Number(amount || 0).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

function IncomeStatement({ accounts = [], balances = {} }) {
  const revenueAccounts = accounts.filter((account) => account.type === "Revenue");
  const expenseAccounts = accounts.filter((account) => account.type === "Expense");

  const revenue = revenueAccounts.reduce((sum, account) => {
    const balance = balances[account.id] || {};
    return sum + Number(balance.credit || 0) - Number(balance.debit || 0);
  }, 0);

  const expenses = expenseAccounts.reduce((sum, account) => {
    const balance = balances[account.id] || {};
    return sum + Number(balance.debit || 0) - Number(balance.credit || 0);
  }, 0);

  return (
    <section className="reports-panel">
      <div className="reports-panel-heading">
        <h2>Income Statement</h2>
        <p>Revenue minus expenses for the selected date range.</p>
      </div>

      <div className="reports-statement">
        <h3>Revenue</h3>
        {revenueAccounts.map((account) => (
          <div className="reports-line" key={account.id}>
            <span>{account.name}</span>
            <strong>
              {formatMoney(
                Number(balances[account.id]?.credit || 0) -
                  Number(balances[account.id]?.debit || 0)
              )}
            </strong>
          </div>
        ))}
        <div className="reports-line reports-subtotal">
          <span>Total Revenue</span>
          <strong>{formatMoney(revenue)}</strong>
        </div>

        <h3>Expenses</h3>
        {expenseAccounts.map((account) => (
          <div className="reports-line" key={account.id}>
            <span>{account.name}</span>
            <strong>
              {formatMoney(
                Number(balances[account.id]?.debit || 0) -
                  Number(balances[account.id]?.credit || 0)
              )}
            </strong>
          </div>
        ))}
        <div className="reports-line reports-subtotal">
          <span>Total Expenses</span>
          <strong>{formatMoney(expenses)}</strong>
        </div>

        <div className="reports-net-income">
          <span>Net Income</span>
          <strong>{formatMoney(revenue - expenses)}</strong>
        </div>
      </div>
    </section>
  );
}

export default IncomeStatement;
