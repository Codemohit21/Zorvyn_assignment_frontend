import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { transformTransactionsToChartData, formatCompactNumber, formatCurrency } from '../../utils/formatters';
import './Charts.css';

const CustomTooltip = ({ active, payload, label, isDarkMode }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip" style={{
        backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
        borderColor: isDarkMode ? '#334155' : '#e2e8f0',
        color: isDarkMode ? '#f8fafc' : '#0f172a',
        padding: '0.75rem',
        borderRadius: '8px',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid'
      }}>
        <p className="font-medium mb-1">{new Date(label).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
        <p className="text-success">Balance: {formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export const BalanceTrendChart = ({ transactions }) => {
  const { isDarkMode } = useFinance();

  const data = useMemo(() => transformTransactionsToChartData(transactions), [transactions]);

  if (!data || data.length === 0) {
    return (
      <div className="chart-card glass-panel flex-center">
        <p className="empty-state">No data available for trend</p>
      </div>
    );
  }

  return (
    <div className="chart-card glass-panel">
      <h3 className="chart-title">Balance Trend</h3>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBalanceStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent-primary)" />
                <stop offset="100%" stopColor="var(--accent-secondary)" />
              </linearGradient>
              <linearGradient id="colorBalanceArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--accent-secondary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#334155' : '#e2e8f0'} />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 12 }}
              tickFormatter={(dateStr) => new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 12 }}
              tickFormatter={(val) => formatCompactNumber(val)}
              width={60} /* Explicit width prevents clipping of large numbers */
            />
            <Tooltip content={<CustomTooltip isDarkMode={isDarkMode} />} />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="url(#colorBalanceStroke)"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorBalanceArea)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
