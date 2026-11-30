import { useState } from "react";
import ExpenseForm from "../components/expenses/Expenseform.jsx";
import ExpenseTable from "../components/expenses/Expensetable.jsx";
import ExpenseSummary from "../components/expenses/ExpenseSummary.jsx";
import ExpenseFilter from "../components/expenses/ExpenseFilter.jsx";

export default function Expenses({ expenses, onAdd, onDelete }) {
  const [expenseFilter, setExpenseFilter] = useState("All");
  const filteredExpenses = expenseFilter === "All"
    ? expenses
    : expenses.filter((expense) => expense.category === expenseFilter);

  return (
    <>
      <header className="page-header">
        <div><p className="eyebrow">Finance</p><h1>Expenses</h1></div>
        <ExpenseForm onAdd={onAdd} />
      </header>
      <ExpenseSummary expenses={expenses} />
      <ExpenseFilter value={expenseFilter} onChange={setExpenseFilter} />
      <ExpenseTable expenses={filteredExpenses} onDelete={onDelete} />
    </>
  );
}
