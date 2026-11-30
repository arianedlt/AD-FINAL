import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Reports.css";
import DateFilter from "../Components/DateFilter";
import IncomeStatement from "../Components/IncomeStatement";
import BalanceSheet from "../Components/BalanceSheet";
import CashFlowStatement from "../Components/CashFlowStatement";
import TrialBalanceReport from "../Components/TrialBalanceReport";
import {
  ACCOUNTS,
  calculateAccountBalances,
  createSalesLedgerEntries,
  normalizeInventory,
  readInventoryItems,
  readStoredArray
} from "../Components/accounting";

const money = (amount) =>
  "PHP " +
  Number(amount || 0).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

function Reports({ inventoryItems: inventoryProp }) {
  const navigate = useNavigate();
  const [activeReport, setActiveReport] = useState("overview");
  const [dateRange, setDateRange] = useState({
    startDate: "",
    endDate: ""
  });
  const [sales, setSales] = useState(readStoredArray("sales"));
  const [manualEntries, setManualEntries] = useState(readStoredArray("ledgerEntries"));
  const [inventory, setInventory] = useState(() =>
    normalizeInventory(
      Array.isArray(inventoryProp) ? inventoryProp : readInventoryItems()
    )
  );

  const refreshData = useCallback(() => {
    setSales(readStoredArray("sales"));
    setManualEntries(readStoredArray("ledgerEntries"));
    if (!Array.isArray(inventoryProp)) {
      setInventory(normalizeInventory(readInventoryItems()));
    }
  }, [inventoryProp]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (
        !event.key ||
        ["sales", "ledgerEntries", "inventory", "inventoryItems"].includes(event.key)
      ) {
        refreshData();
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [refreshData]);

  useEffect(() => {
    if (Array.isArray(inventoryProp)) {
      setInventory(normalizeInventory(inventoryProp));
    }
  }, [inventoryProp]);

  const entries = useMemo(() => {
    return [...createSalesLedgerEntries(sales), ...manualEntries].filter(
      (entry) => {
        const date = String(entry.date || "").slice(0, 10);
        if (!date && (dateRange.startDate || dateRange.endDate)) return false;

        return (
          (!dateRange.startDate || date >= dateRange.startDate) &&
          (!dateRange.endDate || date <= dateRange.endDate)
        );
      }
    );
  }, [sales, manualEntries, dateRange]);

  const balances = useMemo(() => calculateAccountBalances(entries), [entries]);
  const balanceSheetEntries = useMemo(() => {
    if (!dateRange.endDate) return [...createSalesLedgerEntries(sales), ...manualEntries];
    return [...createSalesLedgerEntries(sales), ...manualEntries].filter(
      (entry) => {
        const date = String(entry.date || "").slice(0, 10);
        return Boolean(date) && date <= dateRange.endDate;
      }
    );
  }, [sales, manualEntries, dateRange.endDate]);
  const balanceSheetBalances = useMemo(
    () => calculateAccountBalances(balanceSheetEntries),
    [balanceSheetEntries]
  );

  const revenue =
    Number(balances.sales?.credit || 0) -
    Number(balances.sales?.debit || 0);
  const expenses =
    Number(balances.expense?.debit || 0) -
    Number(balances.expense?.credit || 0);
  const netIncome = revenue - expenses;
  const totalDebits = Object.values(balances).reduce(
    (sum, item) => sum + item.debit,
    0
  );
  const totalCredits = Object.values(balances).reduce(
    (sum, item) => sum + item.credit,
    0
  );
  const balanceSheetNetIncome =
    Number(balanceSheetBalances.sales?.credit || 0) -
    Number(balanceSheetBalances.sales?.debit || 0) -
    (Number(balanceSheetBalances.expense?.debit || 0) -
      Number(balanceSheetBalances.expense?.credit || 0));
  const inventoryCount = inventory.reduce(
    (sum, item) => sum + item.stock,
    0
  );
  const inventoryValue = inventory.reduce(
    (sum, item) => sum + item.stock * item.unitCost,
    0
  );

  const onDateChange = (event) => {
    setDateRange((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const reportTabs = [
    ["overview", "▦", "Overview"],
    ["income", "↗", "Income Statement"],
    ["balance", "⚖", "Balance Sheet"],
    ["cashflow", "⇄", "Cash Flow"],
    ["trial", "☷", "Trial Balance"]
  ];

  return (
    <div className="reports-layout">
      <aside className="reports-sidebar">
        <div className="reports-brand">
          <h2>
            <span>KITA</span>
            <strong>WISE</strong>
          </h2>
          <p>Business Reports</p>
        </div>
        <nav aria-label="Reports navigation">
          {reportTabs.map(([key, icon, label]) => (
            <button
              key={key}
              className={activeReport === key ? "active" : ""}
              onClick={() => setActiveReport(key)}
            >
              <span className="reports-nav-icon" aria-hidden="true">
                {icon}
              </span>
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <button
          className="reports-back-button"
          onClick={() => navigate("/sales")}
        >
          Back to Sales
        </button>
      </aside>

      <main className="reports-main">
        <header className="reports-header">
          <div>
            <p className="reports-eyebrow">KitaWise / Reports</p>
            <h1>{reportTabs.find(([key]) => key === activeReport)?.[2]}</h1>
            <p>
              Reports are calculated from saved Sales and Ledger entries in
              this browser.
            </p>
          </div>
          <button className="reports-refresh" onClick={refreshData}>
            Refresh data
          </button>
        </header>
        <DateFilter
          startDate={dateRange.startDate}
          endDate={dateRange.endDate}
          onChange={onDateChange}
        />

        {activeReport === "overview" && (
          <>
            <section className="reports-summary-grid">
              <article>
                <span>Sales Revenue</span>
                <strong>{money(revenue)}</strong>
              </article>
              <article>
                <span>Operating Expenses</span>
                <strong>{money(expenses)}</strong>
              </article>
              <article>
                <span>Net Income</span>
                <strong>{money(netIncome)}</strong>
              </article>
              <article>
                <span>Ledger Entries</span>
                <strong>{entries.length}</strong>
              </article>
              <article>
                <span>Inventory Units</span>
                <strong>{inventoryCount.toLocaleString("en-PH")}</strong>
              </article>
              <article>
                <span>Inventory Cost Estimate</span>
                <strong>{money(inventoryValue)}</strong>
              </article>
            </section>
            <TrialBalanceReport accounts={ACCOUNTS} balances={balances} />
          </>
        )}

        {activeReport === "income" && (
          <IncomeStatement accounts={ACCOUNTS} balances={balances} />
        )}
        {activeReport === "balance" && (
          <BalanceSheet
            accounts={ACCOUNTS}
            balances={balanceSheetBalances}
            netIncome={balanceSheetNetIncome}
          />
        )}
        {activeReport === "cashflow" && (
          <CashFlowStatement entries={entries} />
        )}
        {activeReport === "trial" && (
          <TrialBalanceReport accounts={ACCOUNTS} balances={balances} />
        )}

        <p className="reports-footnote">
          Debit total: {money(totalDebits)} | Credit total: {money(totalCredits)}
          {inventory.length === 0
            ? " | Inventory data is not connected yet."
            : " | Inventory estimate is informational and is not posted to the ledger."}
        </p>
      </main>
    </div>
  );
}

export default Reports;
