import { useState } from "react";

import FinancialTabs from "../components/financialmanagement/FinancialTabs";
import FinancialSummary from "../components/financialmanagement/FinancialSummary";
import FinancialForm from "../components/financialmanagement/FinancialForm";
import FinancialTable from "../components/financialmanagement/FinancialTable";

import "../components/financialmanagement/financialmanagement.css";

function FinancialManagement() {
  const [activeTab, setActiveTab] = useState("Income");

  const [records, setRecords] = useState({
    Income: [],
    Expenses: [],
    Capital: [],
    Purchases: []
  });

  const [editingRecord, setEditingRecord] = useState(null);

  const currentRecords = records[activeTab];

  const addRecord = (record) => {
    const newRecord = {
      ...record,
      id: Date.now()
    };

    setRecords((previous) => ({
      ...previous,
      [activeTab]: [...previous[activeTab], newRecord]
    }));
  };

  const updateRecord = (updatedRecord) => {
    setRecords((previous) => ({
      ...previous,
      [activeTab]: previous[activeTab].map((record) =>
        record.id === editingRecord.id
          ? { ...updatedRecord, id: editingRecord.id }
          : record
      )
    }));

    setEditingRecord(null);
  };

  const deleteRecord = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    setRecords((previous) => ({
      ...previous,
      [activeTab]: previous[activeTab].filter(
        (record) => record.id !== id
      )
    }));

    if (editingRecord?.id === id) {
      setEditingRecord(null);
    }
  };

  const changeTab = (tab) => {
    setActiveTab(tab);
    setEditingRecord(null);
  };

  return (
    <div className="financial-page">
      <div className="financial-header">
        <h1>Financial Management</h1>
        <p>Manage your business financial records.</p>
      </div>

      <FinancialTabs
        activeTab={activeTab}
        setActiveTab={changeTab}
      />

      <FinancialSummary
        activeTab={activeTab}
        records={currentRecords}
      />

      <FinancialForm
        activeTab={activeTab}
        onAdd={addRecord}
        editingRecord={editingRecord}
        onUpdate={updateRecord}
        onCancel={() => setEditingRecord(null)}
      />

      <FinancialTable
        records={currentRecords}
        onEdit={setEditingRecord}
        onDelete={deleteRecord}
      />
    </div>
  );
}

export default FinancialManagement;
