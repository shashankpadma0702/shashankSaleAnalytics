import React from 'react';
import './DateRangePicker.css';

export default function DateRangePicker({ startDate, endDate, setStartDate, setEndDate }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label>Start Date: </label>
      <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
      <label style={{ marginLeft: '1rem' }}>End Date: </label>
      <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
    </div>
  );
}