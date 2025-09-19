import React from 'react';
import ReactECharts from 'echarts-for-react';
import './Charts.css';

export default function Charts({ report }) {
  if (!report) return null;

  // Color palette (you can change these to match your brand)
  const colorPalette = ['#5470C6', '#91CC75', '#FAC858', '#EE6666', '#73C0DE', '#3BA272', '#FC8452', '#9A60B4', '#EA7CCC'];

  // 1. Region Chart (Vertical Bar)
  const regionChart = {
    title: {
      text: 'Revenue by Region',
      left: 'center',
      textStyle: { fontSize: 16, fontWeight: 'bold' }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: function (params) {
        // Format the value to currency in the tooltip
        const value = params[0].value;
        return `${params[0].name}<br/>${params[0].marker} Revenue: $${value.toLocaleString()}`;
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: report.regionWiseStats.map(r => r._id || 'N/A'),
      axisLabel: {
        rotate: 30 // Rotate labels if they are too long
      }
    },
    yAxis: {
      type: 'value',
      name: 'Revenue ($)',
      axisLabel: {
        formatter: function (value) {
          // Shorten large numbers (e.g., 1000000 -> 1M)
          if (value >= 1000000) {
            return '$' + (value / 1000000).toFixed(1) + 'M';
          } else if (value >= 1000) {
            return '$' + (value / 1000).toFixed(1) + 'K';
          }
          return '$' + value;
        }
      }
    },
    series: [{
      name: 'Revenue',
      type: 'bar',
      data: report.regionWiseStats.map(r => r.revenue),
      itemStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: colorPalette[0] }, // Top color
            { offset: 1, color: '#293c99' } // Darker bottom color for gradient
          ]
        }
      },
      label: {
        show: true,
        position: 'top',
        formatter: function (params) {
          // Format the label on top of the bar
          const value = params.value;
          if (value >= 1000000) {
            return '$' + (value / 1000000).toFixed(1) + 'M';
          }
          return '$' + value.toLocaleString();
        }
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  };

  // 2. Category Chart (Horizontal Bar)
  const categoryChart = {
    title: {
      text: 'Revenue by Category',
      left: 'center',
      textStyle: { fontSize: 16, fontWeight: 'bold' }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: function (params) {
        const value = params[0].value;
        return `${params[0].name}<br/>${params[0].marker} Revenue: $${value.toLocaleString()}`;
      }
    },
    grid: {
      left: '15%', // Give more space on the left for long category names
      right: '5%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      name: 'Revenue ($)',
      axisLabel: {
        formatter: function (value) {
          if (value >= 1000000) {
            return '$' + (value / 1000000).toFixed(1) + 'M';
          } else if (value >= 1000) {
            return '$' + (value / 1000).toFixed(1) + 'K';
          }
          return '$' + value;
        }
      }
    },
    yAxis: {
      type: 'category',
      data: report.categoryWiseStats.map(c => c._id || 'Uncategorized'),
      axisLabel: {
        interval: 0 // Ensures all labels are shown
      }
    },
    series: [{
      name: 'Revenue',
      type: 'bar',
      data: report.categoryWiseStats.map(c => c.revenue),
      itemStyle: {
        color: function(params) {
          // Cycle through the color palette for each category
          return colorPalette[params.dataIndex % colorPalette.length];
        }
      },
      label: {
        show: true,
        position: 'right',
        formatter: function (params) {
          const value = params.value;
          if (value >= 1000000) {
            return '$' + (value / 1000000).toFixed(1) + 'M';
          }
          return '$' + value.toLocaleString();
        }
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  };

  // Return Statement
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
      <ReactECharts option={regionChart} style={{ height: '400px', flex: '1 1 45%', minWidth: '300px' }} />
      <ReactECharts option={categoryChart} style={{ height: '400px', flex: '1 1 45%', minWidth: '300px' }} />
    </div>
  );
}