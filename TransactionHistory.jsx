import React, { useMemo, useState } from "react";
import { ACCOUNTS } from "./accounting";

function TransactionHistory({ entries = [], limit, onDeleteEntry }) {
  const [type, setType] = useState("all");
  const [dateInput, setDateInput] = useState("");
  const [searchDate, setSearchDate] = useState("");

  const accountName = (accountId) =>
    ACCOUNTS.find((account) => account.id === accountId)?.name || "Unknown account";

  const formatAmount = (amount) =>
    `PHP ${Number(amount || 0).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;

  const visibleEntries = useMemo(() => {
    const filtered = entries.filter((entry) => {
      const isSale = entry.creditAccountId === "sales" || entry.source === "Sales Form";
      const isExpense = entry.debitAccountId === "expense";
      const isCapital = entry.creditAccountId === "equity" || entry.source === "Capital";
      const matchesType =
        type === "all" || (type === "sales" && isSale) ||
        (type === "expenses" && isExpense) || (type === "capital" && isCapital);
      const matchesDate = !searchDate || String(entry.date || "").slice(0, 10) === searchDate;
      return matchesType && matchesDate;
    });
    return limit ? filtered.slice(0, limit) : filtered;
  }, [entries, limit, searchDate, type]);

  const tabs = [
    ["all", "All Transactions"],
    ["sales", "Sales"],
    ["expenses", "Expenses"],
    ["capital", "Capital"]
  ];

  return (
    <section className="ledger-panel">
      <div className="ledger-panel-heading">
        <h2>Transaction History</h2>
        <p>Review sales and expenses with their debit and credit details.</p>
      </div>

      <div className="ledger-history-controls">
        <div className="ledger-history-tabs" role="tablist" aria-label="Transaction type">
          {tabs.map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={type === key}
              className={type === key ? "active" : ""}
              onClick={() => setType(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <form
          className="ledger-date-search"
          onSubmit={(event) => {
            event.preventDefault();
            setSearchDate(dateInput);
          }}
        >
          <label htmlFor="ledger-transaction-date">Search by date</label>
          <input
            id="ledger-transaction-date"
            type="date"
            value={dateInput}
            onChange={(event) => setDateInput(event.target.value)}
          />
          <button type="submit" className="ledger-search-button">Search</button>
          {searchDate && (
            <button
              type="button"
              className="ledger-clear-search"
              onClick={() => {
                setDateInput("");
                setSearchDate("");
              }}
            >
              Clear
            </button>
          )}
        </form>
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
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {visibleEntries.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.date || "-"}</td>
                <td>{entry.description || "Transaction"}</td>
                <td>{accountName(entry.debitAccountId)}</td>
                <td>{formatAmount(entry.amount)}</td>
                <td>{accountName(entry.creditAccountId)}</td>
                <td>{formatAmount(entry.amount)}</td>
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
                <td colSpan="7" className="ledger-empty">
                  No transactions found for this selection.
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
