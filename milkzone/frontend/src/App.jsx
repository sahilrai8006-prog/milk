import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AreaDetail from './pages/AreaDetail';
import CustomerDetail from './pages/CustomerDetail';
import Reports from './pages/Reports';
import { Milk } from 'lucide-react';

function App() {
  return (
    <Router>
      <div className="container">
        <nav className="nav">
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Milk color="#6366f1" size={32} />
            <h1>MilkZone</h1>
          </Link>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</Link>
            <Link to="/reports" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Reports</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/area/:areaName" element={<AreaDetail />} />
          <Route path="/area/:areaName/customer/:customerName" element={<CustomerDetail />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
