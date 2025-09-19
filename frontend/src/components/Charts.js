import React from 'react';
import ReactECharts from 'echarts-for-react';
import './Charts.css';


export default function Charts({ report }) {
  if (!report) return null;

  const regionChart = {
    title: { text: 'Region-wise Revenue' },
    xAxis: { type: 'category', data: report.regionWiseStats.map(r => r._id) },
    yAxis: { type: 'value' },
    series: [{ data: report.regionWiseStats.map(r => r.revenue), type: 'bar' }],
  };

  const categoryChart = {
    title: { text: 'Category-wise Revenue' },
    xAxis: { type: 'category', data: report.categoryWiseStats.map(c => c._id) },
    yAxis: { type: 'value' },
    series: [{ data: report.categoryWiseStats.map(c => c.revenue), type: 'bar' }],
  };

  return (
    <div style={{ display: 'flex', gap: '2rem' }}>
      <ReactECharts option={regionChart} style={{ height: '300px', width: '50%' }} />
      <ReactECharts option={categoryChart} style={{ height: '300px', width: '50%' }} />
    </div>
  );
}