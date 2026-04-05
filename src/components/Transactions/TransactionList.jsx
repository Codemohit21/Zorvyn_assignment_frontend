import React, { useState, useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { Edit2, Trash2, ArrowUpRight, ArrowDownRight, ArrowUpDown } from 'lucide-react';
import './TransactionsComponents.css';

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', { 
    year: 'numeric', month: 'short', day: 'numeric' 
  });
};

export const TransactionList = ({ transactions, onEdit }) => {
  const { isAdmin, deleteTransaction } = useFinance();
  const [sortField, setSortField] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc'); // Default to desc on new field
    }
  };

  const sortedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => {
      let comparison = 0;
      if (sortField === 'date') {
        comparison = new Date(a.date) - new Date(b.date);
      } else if (sortField === 'amount') {
        comparison = a.amount - b.amount;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [transactions, sortField, sortOrder]);

  if (transactions.length === 0) {
    return (
      <div className="empty-state text-center mt-4">
        No transactions match your criteria.
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Description</th>
            <th>Category</th>
            <th className="sortable" onClick={() => handleSort('date')}>
              Date <ArrowUpDown size={14} className="ml-1 opacity-50" />
            </th>
            <th className="sortable text-right" onClick={() => handleSort('amount')}>
              Amount <ArrowUpDown size={14} className="ml-1 opacity-50" />
            </th>
            {isAdmin && <th className="text-right">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {sortedTransactions.map(t => (
            <tr key={t.id} className="animate-fade-in">
              <td>
                <div className={`type-icon ${t.type}`}>
                  {t.type === 'income' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                </div>
              </td>
              <td>{t.description}</td>
              <td><span className="category-badge">{t.category}</span></td>
              <td className="text-muted">{formatDate(t.date)}</td>
              <td className={`text-right font-medium ${t.type === 'income' ? 'text-success' : ''}`}>
                {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
              </td>
              {isAdmin && (
                <td className="text-right">
                  <button className="icon-btn edit-btn" onClick={() => onEdit(t)} title="Edit">
                    <Edit2 size={16} />
                  </button>
                  <button className="icon-btn delete-btn" onClick={() => deleteTransaction(t.id)} title="Delete">
                    <Trash2 size={16} />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
