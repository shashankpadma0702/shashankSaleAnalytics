import React from 'react';
import './ReportsTable.css';

export default function ReportsTable({ reports }) {
  return (
    <table border="1" cellPadding="8" style={{ marginTop: '2rem', width: '100%' }}>
      <thead>
        <tr>
          <th>Report Date</th>
          <th>Start</th>
          <th>End</th>
          <th>Revenue</th>
        </tr>
      </thead>
      <tbody>
        {reports.map((r) => (
          <tr key={r._id}>
            <td>{new Date(r.reportDate).toLocaleDateString()}</td>
            <td>{new Date(r.startDate).toLocaleDateString()}</td>
            <td>{new Date(r.endDate).toLocaleDateString()}</td>
            <td>₹{r.totalRevenue}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}