import { useEffect, useState } from "react";

function FinancialForm({
  activeTab,
  onAdd,
  editingRecord,
  onUpdate,
  onCancel
}) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    description: ""
  });

  const categories = {
    Income: ["Other Income"],
    Expenses: [
      "Utilities",
      "Rent",
      "Transportation",
      "Salaries",
      "Other Expenses"
    ],
    Capital: [
      "Initial Capital",
      "Additional Investment",
      "Owner's Withdrawal"
    ],
    Purchases: [
      "Inventory",
      "Raw Materials",
      "Packaging",
      "Equipment",
      "Other Purchases"
    ]
  };

  useEffect(() => {
    if (editingRecord) {
      setForm(editingRecord);
    } else {
      setForm({
        name: "",
        category: "",
        amount: "",
        date: new Date().toISOString().split("T")[0],
        description: ""
      });
    }
  }, [editingRecord, activeTab]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.category ||
        !form.amount || Number(form.amount) <= 0) {
      alert("Please complete the required fields.");
      return;
    }

    if (editingRecord) {
      onUpdate({ ...form, amount: Number(form.amount) });
    } else {
      onAdd({ ...form, amount: Number(form.amount) });
    }

    setForm({
      name: "",
      category: "",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      description: ""
    });
  };

  return (
    <form className="financial-form" onSubmit={handleSubmit}>
      <h3>{editingRecord ? "Edit Record" : `Add ${activeTab} Record`}</h3>

      <div className="financial-form-grid">
        <input
          name="name"
          placeholder="Record Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          {categories[activeTab].map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="amount"
          placeholder="Amount (₱)"
          min="0.01"
          step="0.01"
          value={form.amount}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <input
          className="description-input"
          name="description"
          placeholder="Description (optional)"
          value={form.description}
          onChange={handleChange}
        />
      </div>

      <div className="financial-form-actions">
        <button type="submit" className="save-button">
          {editingRecord ? "Update Record" : "Add Record"}
        </button>

        {editingRecord && (
          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default FinancialForm;
