import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialTransactions } from '../data/mockData';

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
  // State for Role: 'Viewer' | 'Admin'
  const [role, setRole] = useState('Admin');
  
  // State for Dark Mode
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // State for Transactions
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialTransactions;
      }
    }
    return initialTransactions;
  });

  // Persist Theme preference and apply to body
  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  // Persist Transactions
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Handlers
  const toggleTheme = () => setIsDarkMode(prev => !prev);
  const toggleRole = () => setRole(prev => prev === 'Admin' ? 'Viewer' : 'Admin');

  const addTransaction = (transaction) => {
    if (role !== 'Admin') return; // Enforce role based logic
    setTransactions(prev => [{ ...transaction, id: Date.now().toString() }, ...prev]);
  };

  const updateTransaction = (id, updatedData) => {
    if (role !== 'Admin') return;
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  const deleteTransaction = (id) => {
    if (role !== 'Admin') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const value = {
    role,
    setRole,
    toggleRole,
    isAdmin: role === 'Admin',
    isDarkMode,
    toggleTheme,
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
};
