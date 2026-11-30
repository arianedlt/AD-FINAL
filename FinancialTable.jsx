function FinancialTable({ records, onEdit, onDelete }) {
  return (
    <div className="financial-table-container">
      <h3>Financial Records</h3>

      <div className="table-scroll">
        <table className="financial-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-records">
                  No records available.
                </td>
              </tr>
            ) : (
              records.map((record) => (
                <tr key={record.id}>
                  <td>{record.date}</td>
                  <td>{record.name}</td>
                  <td>{record.category}</td>
                  <td>
                    ₱{Number(record.amount).toLocaleString("en-PH", {
                      minimumFractionDigits: 2
                    })}
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="edit-button"
                        onClick={() => onEdit(record)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => onDelete(record.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FinancialTable;
