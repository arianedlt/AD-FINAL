import WasteForm from "../components/waste/WasteForm.jsx";
import WasteHistory from "../components/waste/WasteHistory.jsx";
import WasteSummary from "../components/waste/WasteSummary.jsx";
import WasteChart from "../components/waste/WasteChart.jsx";

export default function Waste({ entries, onAdd, onDelete }) {
  return (
    <>
      <header className="page-header">
        <div><p className="eyebrow">Operations</p><h1>Waste Log</h1></div>
        <WasteForm onAdd={onAdd} />
      </header>
      <WasteSummary entries={entries} />
      <div className="waste-grid">
        <WasteChart entries={entries} />
        <WasteHistory entries={entries} onDelete={onDelete} />
      </div>
    </>
  );
}
