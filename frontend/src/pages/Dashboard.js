import React, { useState, useEffect } from 'react';
import { fetchReports, generateReport } from '../services/api';
import DateRangePicker from '../components/DateRangePicker';
import DashboardCards from '../components/DashboardCards';
import Charts from '../components/Charts';
import ReportsTable from '../components/ReportsTable';
import './Dashboard.css';

export default function Dashboard() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [report, setReport] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [dateError, setDateError] = useState('');

  const validateDates = () => {
    if (!startDate || !endDate) {
      setDateError('Please select both start and end dates');
      return false;
    }
    
    if (new Date(startDate) > new Date(endDate)) {
      setDateError('End date must be after start date');
      return false;
    }
    
    setDateError('');
    return true;
  };

  const loadHistory = async () => {
    try {
      setLoading(true);
      const { data } = await fetchReports();
      setHistory(data);
      if (data.length > 0) setReport(data[0]);
    } catch (error) {
      console.error('Failed to load report history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!validateDates()) return;
    
    try {
      setLoading(true);
      const { data } = await generateReport({ startDate, endDate });
      setReport(data);
      loadHistory();
    } catch (error) {
      console.error('Failed to generate report:', error);
      alert('Failed to generate report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const exportReport = () => {
    if (!report) {
      alert('Please generate a report first');
      return;
    }
    
    // Simple export implementation
    const csvContent = [
      ['Report Date', 'Start Date', 'End Date', 'Revenue'],
      ...history.map(r => [r.reportDate, r.start, r.end, r.revenue])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales-report-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
         <h1>
        <span className="main-heading">📊</span>
        Sales Analytics Dashboard
        </h1>
        <p>Track and analyze your sales performance</p>
      </header>

      <div className="controls-section">
        <div className="date-controls">
          <DateRangePicker 
            startDate={startDate} 
            endDate={endDate} 
            setStartDate={setStartDate}
            setEndDate={setEndDate}
          />
          {dateError && <div className="error-message">{dateError}</div>}
          <div className="action-buttons">
            <button 
              className="generate-btn"
              onClick={handleGenerate}
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Generating...
                </>
              ) : (
                <>
                  <i className="fas fa-sync-alt"></i>
                  Generate Report
                </>
              )}
            </button>
            <button className="export-btn" onClick={exportReport} disabled={!report}>
              <i className="fas fa-download"></i>
              Export Report
            </button>
          </div>
        </div>
        
        <div className="view-tabs">
          <button 
            className={activeTab === 'overview' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('overview')}
          >
            <i className="fas fa-home"></i>
            Overview
          </button>
          <button 
            className={activeTab === 'reports' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('reports')}
          >
            <i className="fas fa-file-alt"></i>
            Report History
          </button>
          <button 
            className={activeTab === 'analytics' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('analytics')}
          >
            <i className="fas fa-chart-bar"></i>
            Advanced Analytics
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <>
          <DashboardCards report={report} loading={loading} />
          <div className="charts-section">
            <Charts report={report} />
          </div>
        </>
      )}

      {activeTab === 'reports' && (
        <div className="reports-section">
          <div className="section-header">
            <h2>
              <i className="fas fa-history"></i>
              Report History
            </h2>
            <div className="results-count">
              {history.length} report{history.length !== 1 ? 's' : ''} found
            </div>
          </div>
          <ReportsTable reports={history} />
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="analytics-section">
          <div className="section-header">
            <h2>
              <i className="fas fa-chart-pie"></i>
              Advanced Analytics
            </h2>
            <p>Detailed analysis of sales performance metrics</p>
          </div>
          <div className="placeholder-content">
            <i className="fas fa-chart-area"></i>
            <h3>Advanced Analytics Coming Soon</h3>
            <p>This section will include detailed analytics, trend analysis, and predictive insights.</p>
          </div>
        </div>
      )}

      <footer className="dashboard-footer">
        <p>Last updated: {new Date().toLocaleString()}</p>
        <p>Sales Analytics Dashboard v1.2 • © 2023 Your Company</p>
      </footer>
    </div>
  );
}