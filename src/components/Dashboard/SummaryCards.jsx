import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import './SummaryCards.css';

export const SummaryCards = ({ income, expense, balance }) => {
  const cards = [
    {
      title: 'Total Balance',
      value: balance,
      icon: Wallet,
      iconColor: 'white',
      valueColor: 'var(--text-primary)',
      bg: 'var(--gradient-primary)'
    },
    {
      title: 'Total Income',
      value: income,
      icon: TrendingUp,
      iconColor: 'white',
      valueColor: 'var(--accent-success)',
      bg: 'var(--gradient-success)'
    },
    {
      title: 'Total Expenses',
      value: expense,
      icon: TrendingDown,
      iconColor: 'white',
      valueColor: 'var(--accent-danger)',
      bg: 'var(--gradient-danger)'
    }
  ];

  return (
    <div className="summary-cards-container">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div key={idx} className="summary-card glass-panel">
            <div className="summary-card-header">
              <div
                className="summary-icon"
                style={{ color: card.iconColor, background: card.bg }}
              >
                <Icon size={24} />
              </div>
              <h3 className="summary-title">{card.title}</h3>
            </div>
            <div className="summary-value" style={{ color: card.valueColor }}>
              {formatCurrency(card.value)}
            </div>
          </div>
        );
      })}
    </div>
  );
};
