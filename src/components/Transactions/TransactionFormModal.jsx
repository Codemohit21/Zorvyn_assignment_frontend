import React, { useState, useEffect } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { CATEGORIES, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../../data/mockData';
import { X } from 'lucide-react';
import './TransactionsComponents.css';

export const TransactionFormModal = ({ isOpen, onClose, transactionToEdit }) => {
  const { addTransaction, updateTransaction } = useFinance();
  
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: EXPENSE_CATEGORIES[0],
    type: 'expense'
  });

  useEffect(() => {
    if (transactionToEdit) {
      setFormData({
        ...transactionToEdit,
        // Convert number amount to string for the input
        amount: transactionToEdit.amount.toString() 
      });
    } else {
      setFormData({
        description: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        category: EXPENSE_CATEGORIES[0],
        type: 'expense'
      });
    }
  }, [transactionToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTypeChange = (newType) => {
    setFormData(prev => {
      let newCategory = prev.category;
      if (newType === 'income' && !INCOME_CATEGORIES.includes(newCategory)) {
        newCategory = INCOME_CATEGORIES[0];
      } else if (newType === 'expense' && !EXPENSE_CATEGORIES.includes(newCategory)) {
        newCategory = EXPENSE_CATEGORIES[0];
      }
      return { ...prev, type: newType, category: newCategory };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      amount: parseFloat(formData.amount)
    };

    if (transactionToEdit) {
      updateTransaction(transactionToEdit.id, payload);
    } else {
      addTransaction(payload);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel animate-fade-in">
        <div className="modal-header">
          <h3>{transactionToEdit ? 'Edit Transaction' : 'Add Transaction'}</h3>
          <button className="icon-btn" onClick={onClose}><X size={20} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Type</label>
            <div className="type-toggle">
              <button 
                type="button" 
                className={`type-btn ${formData.type === 'income' ? 'active-income' : ''}`}
                onClick={() => handleTypeChange('income')}
              >
                Income
              </button>
              <button 
                type="button" 
                className={`type-btn ${formData.type === 'expense' ? 'active-expense' : ''}`}
                onClick={() => handleTypeChange('expense')}
              >
                Expense
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <input 
              type="text" 
              name="description" 
              value={formData.description} 
              onChange={handleChange} 
              required 
              placeholder="e.g. Groceries"
            />
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label>Amount</label>
              <input 
                type="number" 
                name="amount" 
                value={formData.amount} 
                onChange={handleChange} 
                required 
                min="0" 
                step="0.01" 
                placeholder="0.00"
              />
            </div>
            
            <div className="form-group flex-1">
              <label>Date</label>
              <input 
                type="date" 
                name="date" 
                value={formData.date} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange} required>
              {CATEGORIES.map(cat => {
                const isAllowed = formData.type === 'income' 
                  ? INCOME_CATEGORIES.includes(cat) 
                  : EXPENSE_CATEGORIES.includes(cat);
                return (
                  <option key={cat} value={cat} disabled={!isAllowed}>
                    {cat}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Transaction</button>
          </div>
        </form>
      </div>
    </div>
  );
};
