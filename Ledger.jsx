import React, { useEffect, useMemo, useState } from "react";
import "./Ledger.css";
import AccountBalances from "../Components/AccountBalances";
import CapitalEntry from "../Components/CapitalEntry";
import ChartsofAccounts from "../Components/ChartsofAccounts";
import DebitandCreditRecords from "../Components/DebitandCreditRecords";
import GeneralLedger from "../Components/GeneralLedger";
import JournalEntries from "../Components/JournalEntries";
import TransactionHistory from "../Components/TransactionHistory";
import TrialBalance from "../Components/TrialBalance";
import {
  ACCOUNTS,
  calculateAccountBalances,
  createSalesLedgerEntries,
  normalizeInventory,
  readInventoryItems,
  readStoredArray
} from "../Components/accounting";

function Ledger({ inventoryItems: inventoryProp }) {
  const [section, setSection] = useState("overview");
  const [manualEntries, setManualEntries] = useState(() => {
    const saved = readStoredArray("ledgerEntries");
    return Array.isArray(saved) ? saved : [];
  });
  const [sales, setSales] = useState(() => {
    const saved = readStoredArray("sales");
    return Array.isArray(saved) ? saved : [];
  });
  const [inventory, setInventory] = useState(() =>
    normalizeInventory(
      Array.isArray(inventoryProp) ? inventoryProp : readInventoryItems()
    )
  );

  useEffect(() => {
    localStorage.setItem("ledgerEntries", JSON.stringify(manualEntries));
  }, [manualEntries]);

  useEffect(() => {
    if (Array.isArray(inventoryProp)) {
      setInventory(normalizeInventory(inventoryProp));
    }
  }, [inventoryProp]);

  useEffect(() => {
    const refresh = (event) => {
      if (!event || event.key === "sales") {
        const saved = readStoredArray("sales");
        setSales(Array.isArray(saved) ? saved : []);
      }
      if (
        (!event || event.key === "inventoryItems" || event.key === "inventory") &&
        !Array.isArray(inventoryProp)
      ) {
        setInventory(normalizeInventory(readInventoryItems()));
      }
    };
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [inventoryProp]);

  const salesEntries = useMemo(() => createSalesLedgerEntries(sales), [sales]);
  const entries = useMemo(
    () => [...salesEntries, ...manualEntries],
    [salesEntries, manualEntries]
  );

  const balances = useMemo(() => {
    return calculateAccountBalances(entries, ACCOUNTS);
  }, [entries]);

  const handleAddEntry = (entry) => {
    setManualEntries((current) => [entry, ...current]);
  };

  const handleDeleteEntry = (entry) => {
    if (String(entry.id).startsWith("sale-")) {
      const saleId = String(entry.id).slice(5);
      const updatedSales = sales.filter((sale) => String(sale.id) !== saleId);
      localStorage.setItem("sales", JSON.stringify(updatedSales));
      setSales(updatedSales);
      return;
    }

    setManualEntries((current) =>
      current.filter((item) => item.id !== entry.id)
    );
  };

  const titles = {
    overview: "Ledger Overview",
    journal: "Journal Entries",
    capital: "Add Capital",
    general: "General Ledger",
    trial: "Trial Balance",
    history: "Transaction History",
    debitCredit: "Debit and Credit Records",
    accounts: "Chart of Accounts",
  };

  const renderSection = () => {
    switch (section) {
      case "journal":
        return (
          <JournalEntries
            accounts={ACCOUNTS}
            inventoryItems={inventory}
            onAddEntry={handleAddEntry}
          />
        );
      case "capital":
        return <CapitalEntry onAddEntry={handleAddEntry} />;
      case "general":
        return <GeneralLedger accounts={ACCOUNTS} entries={entries} />;
      case "trial":
        return <TrialBalance accounts={ACCOUNTS} balances={balances} />;
      case "history":
        return (
          <TransactionHistory
            entries={entries}
            onDeleteEntry={handleDeleteEntry}
          />
        );
      case "debitCredit":
        return (
          <DebitandCreditRecords entries={entries} accounts={ACCOUNTS} />
        );
      case "accounts":
        return <ChartsofAccounts accounts={ACCOUNTS} />;
      case "overview":
      default: {
        const debitTotal = entries.reduce(
          (sum, entry) => sum + Number(entry.amount || 0), 0
        );
        return (
          <>
            <div className="ledger-stat-grid">
              <article className="ledger-stat-card">
                <span>Ledger Entries</span>
                <strong>{entries.length}</strong>
              </article>
              <article className="ledger-stat-card">
                <span>Total Debits</span>
                <strong>
                  PHP {debitTotal.toLocaleString("en-PH", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </strong>
              </article>
            </div>
            <AccountBalances accounts={ACCOUNTS} balances={balances} />
            <TransactionHistory
              entries={entries}
              limit={5}
              onDeleteEntry={handleDeleteEntry}
            />
          </>
        );
      }
    }
  };

  const navigation = [
    ["overview", "▦", "Overview"],
    ["journal", "▤", "Journal Entries"],
    ["capital", "$", "Add Capital"],
    ["general", "▣", "General Ledger"],
    ["trial", "⚖", "Trial Balance"],
    ["history", "◷", "Transaction History"],
    ["debitCredit", "⇄", "Debit and Credit"],
    ["accounts", "▥", "Chart of Accounts"]
  ];

  return (
    <div className="ledger-layout">
      <aside className="ledger-sidebar">
        <div className="ledger-brand">
          <h2>
            <span className="ledger-brand-kita">KITA</span>
            <span className="ledger-brand-wise">WISE</span>
          </h2>
          <p>Accounting</p>
        </div>
        <nav aria-label="Ledger sections">
          {navigation.map(([key, icon, label]) => (
            <button
              key={key}
              className={section === key ? "active" : ""}
              onClick={() => setSection(key)}
            >
              <span className="ledger-nav-icon" aria-hidden="true">
                {icon}
              </span>
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="ledger-main">
        <header className="ledger-header">
          <div>
            <p className="ledger-eyebrow">KitaWise / Accounting</p>
            <h1>{titles[section]}</h1>
            <p>Sales Form records are included automatically.</p>
          </div>
          <button
            className="ledger-primary-button"
            onClick={() => setSection("journal")}
          >
            + New Entry
          </button>
        </header>
        <div className="ledger-content">
          {renderSection()}
        </div>
      </main>
    </div>
  );
}

export default Ledger;
