import React from "react";

function DateFilter({ startDate, endDate, onChange }) {
  return (
    <section className="reports-date-filter" aria-label="Report date range">
      <div className="reports-date-field">
        <label htmlFor="reports-start-date">From</label>
        <input
          id="reports-start-date"
          type="date"
          name="startDate"
          value={startDate}
          onChange={onChange}
        />
      </div>
      <div className="reports-date-field">
        <label htmlFor="reports-end-date">To</label>
        <input
          id="reports-end-date"
          type="date"
          name="endDate"
          value={endDate}
          onChange={onChange}
        />
      </div>
      <button
        type="button"
        className="reports-clear-filter"
        onClick={() => {
          onChange({ target: { name: "startDate", value: "" } });
          onChange({ target: { name: "endDate", value: "" } });
        }}
      >
        Clear Dates
      </button>
    </section>
  );
}

export default DateFilter;
