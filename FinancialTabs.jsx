function FinancialTabs({ activeTab, setActiveTab }) {
  const tabs = ["Income", "Expenses", "Capital", "Purchases"];

  return (
    <div className="financial-tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={activeTab === tab ? "active" : ""}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default FinancialTabs;
