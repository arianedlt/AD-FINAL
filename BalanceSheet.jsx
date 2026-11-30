import React from "react";

const formatMoney = (amount) =>
  "PHP " +
  Number(amount || 0).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

function BalanceSheet({ accounts = [], balances = {}, netIncome = 0 }) {
  const assets = accounts.filter((account) => account.type === "Asset");
  const liabilities = accounts.filter((account) => account.type === "Liability");
  const equityAccounts = accounts.filter((account) => account.type === "Equity");

  const assetTotal = assets.reduce((sum, account) => {
    const balance = balances[account.id] || {};
    return sum + Number(balance.debit || 0) - Number(balance.credit || 0);
  }, 0);

  const liabilityTotal = liabilities.reduce((sum, account) => {
    const balance = balances[account.id] || {};
    return sum + Number(balance.credit || 0) - Number(balance.debit || 0);
  }, 0);

  const equityTotal = equityAccounts.reduce((sum, account) => {
    const balance = balances[account.id] || {};
    return sum + Number(balance.credit || 0) - Number(balance.debit || 0);
  }, 0) + Number(netIncome || 0);

  return (
    <section className="reports-panel">
      <div className="reports-panel-heading">
        <h2>Balance Sheet</h2>
        <p>Assets, liabilities, and equity for the selected date range.</p>
      </div>

      <div className="reports-balance-grid">
        <div className="reports-statement">
          <h3>Assets</h3>
          {assets.map((account) => (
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
            <span>Total Assets</span>
            <strong>{formatMoney(assetTotal)}</strong>
          </div>
        </div>

        <div className="reports-statement">
          <h3>Liabilities and Equity</h3>
          {liabilities.map((account) => (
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
          {equityAccounts.map((account) => (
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
          <div className="reports-line">
            <span>Current Net Income</span>
            <strong>{formatMoney(netIncome)}</strong>
          </div>
          <div className="reports-line reports-subtotal">
            <span>Total Liabilities and Equity</span>
            <strong>{formatMoney(liabilityTotal + equityTotal)}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BalanceSheet;
