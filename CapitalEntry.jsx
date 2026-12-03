import React, { useState } from "react";

function CapitalEntry({ onAddEntry }) {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState("Owner capital contribution");
  const [amount, setAmount] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = Number(amount);
    if (!date || !description.trim() || !Number.isFinite(value) || value <= 0) return;

    onAddEntry({
      id: `capital-${Date.now()}`,
      date,
      description: description.trim(),
      source: "Capital",
      debitAccountId: "cash",
      creditAccountId: "equity",
      amount: value
    });
    setDescription("Owner capital contribution");
    setAmount("");
  };

  return (
    <section className="ledger-panel">
      <div className="ledger-panel-heading">
        <h2>Add Capital</h2>
        <p>Record an owner contribution as a debit to Cash and a credit to Owner Equity.</p>
      </div>
      <form className="ledger-form" onSubmit={handleSubmit}>
        <div className="ledger-form-group">
          <label htmlFor="capital-date">Date</label>
          <input id="capital-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
        </div>
        <div className="ledger-form-group ledger-form-wide">
          <label htmlFor="capital-description">Description</label>
          <input id="capital-description" type="text" value={description} onChange={(event) => setDescription(event.target.value)} required />
        </div>
        <div className="ledger-form-group">
          <label htmlFor="capital-amount">Capital Amount (PHP)</label>
          <input id="capital-amount" type="number" min="0.01" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} required />
        </div>
        <div className="ledger-form-actions ledger-form-wide">
          <button className="ledger-primary-button" type="submit">Save Capital</button>
        </div>
      </form>
    </section>
  );
}

export default CapitalEntry;
