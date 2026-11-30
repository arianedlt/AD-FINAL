export const ACCOUNTS = [
  { id: "cash", code: "1000", name: "Cash", type: "Asset", normalBalance: "Debit" },
  { id: "inventory", code: "1200", name: "Inventory", type: "Asset", normalBalance: "Debit" },
  { id: "payable", code: "2000", name: "Accounts Payable", type: "Liability", normalBalance: "Credit" },
  { id: "equity", code: "3000", name: "Owner Equity", type: "Equity", normalBalance: "Credit" },
  { id: "sales", code: "4000", name: "Sales Revenue", type: "Revenue", normalBalance: "Credit" },
  { id: "expense", code: "5000", name: "Operating Expense", type: "Expense", normalBalance: "Debit" }
];

export function readStoredValue(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

export function readStoredArray(key) {
  const value = readStoredValue(key, []);
  return Array.isArray(value) ? value : [];
}

export function readInventoryItems() {
  const data = readStoredValue("inventoryItems", null) || readStoredValue("inventory", []);
  if (Array.isArray(data)) return data;
  return data?.items || data?.products || data?.inventoryItems || [];
}

export function normalizeInventory(items = []) {
  return items.map((item, index) => {
    const name = item.name || item.productName || item.product || item.itemName || "Unnamed product";
    return {
      id: String(item.id || item.productId || item.sku || name || index),
      name: String(name),
      stock: Number(item.stock ?? item.quantity ?? item.qty ?? 0),
      unitCost: Number(item.costPrice ?? item.unitCost ?? item.cost ?? item.price ?? 0)
    };
  });
}

export function createSalesLedgerEntries(sales = []) {
  return sales.filter((sale) => Number(sale.total) > 0).map((sale) => ({
    id: `sale-${sale.id}`,
    date: sale.date || "",
    description: `Sale - ${sale.product || sale.productName || "Product"}`,
    source: "Sales Form",
    debitAccountId: "cash",
    creditAccountId: "sales",
    amount: Number(sale.total),
    inventoryProductName: sale.product || sale.productName || ""
  }));
}

export function calculateAccountBalances(entries = [], accounts = ACCOUNTS) {
  const totals = Object.fromEntries(accounts.map(({ id }) => [id, { debit: 0, credit: 0 }]));
  entries.forEach((entry) => {
    const amount = Number(entry.amount) || 0;
    if (totals[entry.debitAccountId]) totals[entry.debitAccountId].debit += amount;
    if (totals[entry.creditAccountId]) totals[entry.creditAccountId].credit += amount;
  });
  return Object.fromEntries(accounts.map(({ id }) => {
    const net = totals[id].debit - totals[id].credit;
    return [id, { debit: Math.max(net, 0), credit: Math.max(-net, 0) }];
  }));
}
