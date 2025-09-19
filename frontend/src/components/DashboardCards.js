import React from 'react';
import './DashboardCards.css';

export default function DashboardCards({ report }) {
  if (!report) {
    return (
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div className="card">Total Orders: --</div>
        <div className="card">Total Revenue: --</div>
        <div className="card">Avg Order Value: --</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
      <div className="card">
        <h3>Total Orders</h3>
        <p className="value">{report.totalOrders || 0}</p>
      </div>
      <div className="card">
        <h3>Total Revenue</h3>
        <p className="value">₹{(report.totalRevenue || 0).toLocaleString()}</p>
      </div>
      <div className="card">
        <h3>Avg Order Value</h3>
        <p className="value">₹{(report.avgOrderValue || 0).toLocaleString()}</p>
      </div>
    </div>
  );
}