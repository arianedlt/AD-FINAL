import React, { useState } from "react";

function JournalEntries({ accounts = [], inventoryItems = [], onAddEntry }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().slice(0, 10),
    description: "",
    debitAccountId: "",
    creditAccountId: "",
    amount: "",
    inventoryProductId: ""
  });

  const selectedInventoryItem = inventoryItems.find(
    (item) => item.id === formData.inventoryProductId
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const amount = Number(formData.amount);

    if (
      !formData.date ||
      !formData.description.trim() ||
      !formData.debitAccountId ||
      !formData.creditAccountId ||
      formData.debitAccountId === formData.creditAccountId ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      alert("Enter a description, different debit and credit accounts, and an amount above zero.");
      return;
    }

    onAddEntry({
      id: "manual-" + Date.now(),
      date: formData.date,
      description: formData.description.trim(),
      source: "Journal",
      debitAccountId: formData.debitAccountId,
      creditAccountId: formData.creditAccountId,
      amount,
      inventoryProductId: selectedInventoryItem?.id || "",
      inventoryProductName: selectedInventoryItem?.name || ""
    });

    setFormData({
      date: new Date().toISOString().slice(0, 10),
      description: "",
      debitAccountId: "",
      creditAccountId: "",
      amount: "",
      inventoryProductId: ""
    });
  };

  return (
    <section className="ledger-panel">
      <div className="ledger-panel-heading">
        <h2>Journal Entry</h2>
        <p>Record a balanced transaction using one debit and one credit.</p>
      </div>

      <form className="ledger-form" onSubmit={handleSubmit}>
        <div className="ledger-form-group">
          <label htmlFor="ledger-date">Date</label>
          <input
            id="ledger-date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="ledger-form-group ledger-form-wide">
          <label htmlFor="ledger-description">Description</label>
          <input
            id="ledger-description"
            name="description"
            type="text"
            placeholder="Describe the transaction"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="ledger-form-group">
          <label htmlFor="ledger-debit-account">Debit Account</label>
          <select
            id="ledger-debit-account"
            name="debitAccountId"
            value={formData.debitAccountId}
            onChange={handleChange}
            required
          >
            <option value="">Choose account</option>
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.code} - {account.name}
              </option>
            ))}
          </select>
        </div>

        <div className="ledger-form-group">
          <label htmlFor="ledger-credit-account">Credit Account</label>
          <select
            id="ledger-credit-account"
            name="creditAccountId"
            value={formData.creditAccountId}
            onChange={handleChange}
            required
          >
            <option value="">Choose account</option>
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.code} - {account.name}
              </option>
            ))}
          </select>
        </div>

        <div className="ledger-form-group">
          <label htmlFor="ledger-amount">Amount (PHP)</label>
          <input
            id="ledger-amount"
            name="amount"
            type="number"
            min="1"
            step="1"
            placeholder="1"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="ledger-form-group">
          <label htmlFor="ledger-inventory-product">Inventory Product (optional)</label>
          <select
            id="ledger-inventory-product"
            name="inventoryProductId"
            value={formData.inventoryProductId}
            onChange={handleChange}
            disabled={inventoryItems.length === 0}
          >
            <option value="">No inventory product</option>
            {inventoryItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          {inventoryItems.length === 0 && (
            <small className="ledger-help">
              Inventory products will appear here when connected.
            </small>
          )}
        </div>

        <div className="ledger-form-actions ledger-form-wide">
          <button className="ledger-primary-button" type="submit">
            Save Journal Entry
          </button>
        </div>
      </form>
    </section>
  );
}

export default JournalEntries;
