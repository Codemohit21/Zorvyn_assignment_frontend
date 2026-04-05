import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, aggregateSpendingData } from '../../utils/formatters';
import './Charts.css';

const COLORS = [
  'var(--accent-primary)', 
  'var(--accent-success)', 
  'var(--accent-warning)', 
  'var(--accent-danger)', 
  'var(--accent-secondary)', 
  '#8B5CF6', 
  '#EC4899', 
  '#06B6D4'
];

export const SpendingBreakdownChart = ({ transactions }) => {
  const { isDarkMode } = useFinance();

  const { data, total } = useMemo(() => aggregateSpendingData(transactions), [transactions]);

  if (total === 0 || data.length === 0) {
    return (
      <div className="chart-card glass-panel flex-center" style={{ minHeight: '400px' }}>
        <p className="empty-state">No expense data available</p>
      </div>
    );
  }

  const topCategory = data[0];
  const top2Percentage = data.slice(0, 2).reduce((sum, item) => sum + item.percentage, 0).toFixed(0);

  return (
    <div className="chart-card glass-panel" style={{ overflow: 'visible' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h3 className="chart-title" style={{ marginBottom: '0.25rem' }}>Spending Breakdown</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--accent-danger)', fontWeight: 500 }}>
          Top Spending: {topCategory.name} ({topCategory.percentage.toFixed(1)}%)
        </p>
      </div>

      {/* PIE CHART SVG WRAPPER */}
      <div style={{ height: '250px', width: '100%', position: 'relative', marginBottom: '1.5rem' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={2}
              dataKey="value"
              stroke={isDarkMode ? '#1e293b' : '#ffffff'}
              strokeWidth={2}
              labelLine={false}
              label={({ percentage, name }) => {
                if (percentage < 5) return null;
                return `${percentage.toFixed(0)}%`;
              }}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatCurrency(value)}
              contentStyle={{
                backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
                borderColor: isDarkMode ? '#334155' : '#e2e8f0',
                color: isDarkMode ? '#f8fafc' : '#0f172a',
                borderRadius: '8px',
                boxShadow: 'var(--shadow-md)'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* NATIVE HTML LEGEND */}
      <div style={{ marginTop: '1rem', paddingBottom: '1rem' }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.875rem' }}>
          {data.map((itemData, index) => (
            <li key={`item-${index}`} style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ backgroundColor: COLORS[index % COLORS.length], width: '10px', height: '10px', borderRadius: '50%', flexShrink: 0, marginRight: '0.75rem' }}></span>
              <span style={{ flex: 1, color: 'var(--text-primary)' }}>{itemData.name}</span>
              <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
                {formatCurrency(itemData.value)} ({itemData.percentage.toFixed(1)}%)
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* INSIGHTS FOOTER */}
      <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          <strong>Insight:</strong> You spent most of your money on {topCategory.name} this period.
          {data.length > 1 ? ` Your top 2 categories alone account for ${top2Percentage}% of all expenses.` : ''}
        </p>
      </div>
    </div>
  );
};
