import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { SummaryCards } from '../components/Dashboard/SummaryCards';
import { BalanceTrendChart } from '../components/Dashboard/BalanceTrendChart';
import { SpendingBreakdownChart } from '../components/Dashboard/SpendingBreakdownChart';
import './Dashboard.css';

export const Dashboard = () => {
  const { transactions } = useFinance();

  // Calculate metrics
  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let inc = 0;
    let exp = 0;
    transactions.forEach(t => {
      if (t.type === 'income') inc += t.amount;
      else if (t.type === 'expense') exp += t.amount;
    });
    return {
      totalIncome: inc,
      totalExpense: exp,
      balance: inc - exp
    };
  }, [transactions]);

  return (
    <div className="page-content dashboard-page animate-fade-in">
      <SummaryCards income={totalIncome} expense={totalExpense} balance={balance} />
      
      <div className="dashboard-grid">
        <BalanceTrendChart transactions={transactions} />
        <SpendingBreakdownChart transactions={transactions} />
      </div>
    </div>
  );
};
