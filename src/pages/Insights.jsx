import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/formatters';
import { Lightbulb, TrendingDown, Target, AlertCircle } from 'lucide-react';
import './Insights.css';

export const Insights = () => {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    if (transactions.length === 0) return null;

    const expenses = transactions.filter(t => t.type === 'expense');
    const income = transactions.filter(t => t.type === 'income');

    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
    const totalIncome = income.reduce((sum, t) => sum + t.amount, 0);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

    // Highest spending category
    const categoryTotals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
    
    let highestCategory = { name: 'None', amount: 0 };
    for (const [cat, amount] of Object.entries(categoryTotals)) {
      if (amount > highestCategory.amount) {
        highestCategory = { name: cat, amount };
      }
    }

    // Largest single expense
    let largestExpense = expenses.length > 0 ? expenses.reduce((prev, current) => (prev.amount > current.amount) ? prev : current) : null;

    return {
      highestCategory,
      savingsRate,
      largestExpense,
      totalExpense
    };
  }, [transactions]);

  if (!insights) {
    return (
      <div className="page-content insights-page flex-center h-full">
        <p className="text-muted">Not enough data to generate insights.</p>
      </div>
    );
  }

  return (
    <div className="page-content insights-page animate-fade-in">
      <div className="insights-header">
        <h2 className="section-title">Financial Insights</h2>
        <p className="subtitle">AI-generated observations based on your transactions</p>
      </div>

      <div className="insights-grid">
        <div className="insight-card glass-panel">
          <div className="insight-icon" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-danger)' }}>
            <TrendingDown size={24} />
          </div>
          <div className="insight-content">
            <h4>Highest Spending Category</h4>
            <p className="insight-value">{insights.highestCategory.name}</p>
            <p className="insight-subtext">You've spent {formatCurrency(insights.highestCategory.amount)} on {insights.highestCategory.name} so far.</p>
          </div>
        </div>

        <div className="insight-card glass-panel">
          <div className="insight-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)' }}>
            <Target size={24} />
          </div>
          <div className="insight-content">
            <h4>Savings Rate</h4>
            <p className="insight-value">{insights.savingsRate.toFixed(1)}%</p>
            <p className="insight-subtext">Your income retained after expenses. {insights.savingsRate > 20 ? 'Great job!' : 'Try to optimize unnecessary costs.'}</p>
          </div>
        </div>

        {insights.largestExpense && (
          <div className="insight-card glass-panel md-col-span-2">
            <div className="insight-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
              <AlertCircle size={24} />
            </div>
            <div className="insight-content">
              <h4>Largest Single Expense</h4>
              <p className="insight-value">{formatCurrency(insights.largestExpense.amount)}</p>
              <p className="insight-subtext">Spotted on {new Date(insights.largestExpense.date).toLocaleDateString()}, for "{insights.largestExpense.description}". Make sure large purchases are budgeted.</p>
            </div>
          </div>
        )}
        
        <div className="insight-card glass-panel md-col-span-2 highlight-card">
          <div className="insight-icon">
            <Lightbulb size={24} />
          </div>
          <div className="insight-content">
            <h4>Smart Tip</h4>
            <p>Reducing your spending in <strong>{insights.highestCategory.name}</strong> by 10% could save you <strong>{formatCurrency(insights.highestCategory.amount * 0.1)}</strong> next month.</p>
          </div>
        </div>

      </div>
    </div>
  );
};
