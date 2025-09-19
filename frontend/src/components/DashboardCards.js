import React from 'react';
import './DashboardCards.css';

export default function DashboardCards({ report }) {
  if (!report) return null;

  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
      <div className="card">Total Orders: {report.totalOrders}</div>
      <div className="card">Total Revenue: ₹{report.totalRevenue}</div>
      <div className="card">Avg Order Value: ₹{report.avgOrderValue}</div>
    </div>
  );
}