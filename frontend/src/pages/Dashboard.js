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
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [dateError, setDateError] = useState('');
  const [apiError, setApiError] = useState('');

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
      setApiError('');
      const { data } = await fetchReports();
      setHistory(data);
      if (data.length > 0) setReport(data[0]);
    } catch (error) {
      console.error('Failed to load report history:', error);
      setApiError('Failed to load report history. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!validateDates()) return;
    
    try {
      setLoading(true);
      setApiError('');
      const { data } = await generateReport({ startDate, endDate });
      setReport(data);
      loadHistory(); // Refresh history after generating new report
    } catch (error) {
      console.error('Failed to generate report:', error);
      setApiError('Failed to generate report. Please try again.');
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
      ...history.map(r => [r.reportDate, r.startDate, r.endDate, r.totalRevenue])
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

  // Sample data fallback for development
  useEffect(() => {
    // If API is not responding, use sample data for development
    if (process.env.NODE_ENV === 'development' && history.length === 0 && !loading) {
      console.log("Using sample data for development");
      const sampleReport = {
        totalOrders: 150,
        totalRevenue: 250000,
        avgOrderValue: 1666.67,
        regionWiseStats: [
          { _id: 'North', revenue: 125000 },
          { _id: 'South', revenue: 98000 },
          { _id: 'East', revenue: 75000 },
          { _id: 'West', revenue: 145000 }
        ],
        categoryWiseStats: [
          { _id: 'Electronics', revenue: 185000 },
          { _id: 'Clothing', revenue: 92000 },
          { _id: 'Home Goods', revenue: 78000 }
        ]
      };
      
      const sampleHistory = [
        { _id: '1', reportDate: '2025-09-19', startDate: '2025-09-20', endDate: '2025-09-17', totalRevenue: 125000 },
        { _id: '2', reportDate: '2025-09-19', startDate: '2025-09-21', endDate: '2025-09-17', totalRevenue: 98000 },
        { _id: '3', reportDate: '2025-09-18', startDate: '2025-09-22', endDate: '2025-09-18', totalRevenue: 75000 },
        { _id: '4', reportDate: '2025-09-18', startDate: '2025-09-23', endDate: '2025-09-15', totalRevenue: 145000 },
        { _id: '5', reportDate: '2025-09-17', startDate: '2025-09-24', endDate: '2025-09-15', totalRevenue: 68000 },
        { _id: '6', reportDate: '2025-09-17', startDate: '2025-09-25', endDate: '2025-09-15', totalRevenue: 92000 },
        { _id: '7', reportDate: '2025-09-16', startDate: '2025-09-26', endDate: '2025-09-16', totalRevenue: 78000 },
        { _id: '8', reportDate: '2025-09-16', startDate: '2025-09-27', endDate: '2025-09-16', totalRevenue: 42000 },
        { _id: '9', reportDate: '2025-09-15', startDate: '2025-09-28', endDate: '2025-09-16', totalRevenue: 65000 },
        { _id: '10', reportDate: '2025-09-15', startDate: '2025-09-29', endDate: '2025-09-16', totalRevenue: 110000 }
      ];
      
      setReport(sampleReport);
      setHistory(sampleHistory);
    }
  }, [history.length, loading]);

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
                  <span className="spinner"></span>
                  Generating...
                </>
              ) : (
                <>
                  <span className="icon">🔄</span>
                  Generate Report
                </>
              )}
            </button>
            <button className="export-btn" onClick={exportReport} disabled={!report}>
              <span className="icon">📥</span>
              Export Report
            </button>
          </div>
        </div>
        
        <div className="view-tabs">
          <button 
            className={activeTab === 'overview' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('overview')}
          >
            <span className="icon">🏠</span>
            Overview
          </button>
          <button 
            className={activeTab === 'reports' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('reports')}
          >
            <span className="icon">📋</span>
            Report History
          </button>
          <button 
            className={activeTab === 'analytics' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('analytics')}
          >
            <span className="icon">📈</span>
            Advanced Analytics
          </button>
        </div>
      </div>

      {apiError && <div className="api-error">{apiError}</div>}

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading dashboard data...</p>
        </div>
      ) : (
        <>
          {activeTab === 'overview' && (
            <>
              <DashboardCards report={report} />
              <div className="charts-section">
                <Charts report={report} />
              </div>
            </>
          )}

          {activeTab === 'reports' && (
            <div className="reports-section">
              <div className="section-header">
                <h2>
                  <span className="icon">📊</span>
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
                  <span className="icon">🔍</span>
                  Advanced Analytics
                </h2>
                <p>Detailed analysis of sales performance metrics</p>
              </div>
              <div className="placeholder-content">
                <span className="icon">🚧</span>
                <h3>Advanced Analytics Coming Soon</h3>
                <p>This section will include detailed analytics, trend analysis, and predictive insights.</p>
              </div>
            </div>
          )}
        </>
      )}

      <footer className="dashboard-footer">
        <p>Last updated: {new Date().toLocaleString()}</p>
        <p>Sales Analytics Dashboard v1.2 • © 2025 Your Company</p>
      </footer>
    </div>
  );
}