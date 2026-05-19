import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const [data, setData] = useState({ grandTotal: 0, visitors: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:3001/api/visitors', {
        headers: {
          'Authorization': `Bearer ${password}`
        }
      });
      
      if (res.ok) {
        const json = await res.json();
        setData(json);
        setIsAuthenticated(true);
      } else {
        setError('Incorrect password. Access denied.');
      }
    } catch (err) {
      console.error("Failed to fetch visitors", err);
      setError('Failed to connect to the server');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="dashboard-container login-mode">
        <form className="dashboard-login-form" onSubmit={handleLogin}>
          <h2>Admin Access</h2>
          <p>Please enter the admin password</p>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            autoFocus
          />
          {error && <p className="dashboard-error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? 'Authenticating...' : 'Login to Dashboard'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div className="grand-total-card">
          <h3>Total Site Visits</h3>
          <p className="total-number">{data.grandTotal}</p>
        </div>
      </div>

      <div className="table-container">
        <table className="visitors-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Visit Count</th>
              <th>Last Visit</th>
            </tr>
          </thead>
          <tbody>
            {data.visitors.map((visitor, index) => (
              <tr key={index}>
                <td className="visitor-name">{visitor.name}</td>
                <td>{visitor.count}</td>
                <td>{new Date(visitor.lastVisit).toLocaleString()}</td>
              </tr>
            ))}
            {data.visitors.length === 0 && (
              <tr>
                <td colSpan="3" className="no-data">No visitors yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
