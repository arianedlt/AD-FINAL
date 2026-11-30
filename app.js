import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import FinancialManagement from "./pages/FinancialManagement";

function App() {
  return (
    <Router>
      <nav style={{ padding: "15px", backgroundColor: "#f0f0f0", marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
        <Link to="/financial-management">Financial Management</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h2>Welcome to Home Page</h2>} />
        <Route 
          path="/financial-management" 
          element={<FinancialManagement />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
