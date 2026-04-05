import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { TransactionList } from '../components/Transactions/TransactionList';
import { TransactionFilters } from '../components/Transactions/TransactionFilters';
import { TransactionFormModal } from '../components/Transactions/TransactionFormModal';
import { Plus } from 'lucide-react';
import './Transactions.css';

export const Transactions = () => {
  const { transactions, isAdmin } = useFinance();
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All'); // 'All', 'income', 'expense'

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactionToEdit, setTransactionToEdit] = useState(null);

  // Filtered Data
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            t.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || t.category === categoryFilter;
      const matchesType = typeFilter === 'All' || t.type === typeFilter;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [transactions, searchTerm, categoryFilter, typeFilter]);

  const handleOpenModal = (transaction = null) => {
    setTransactionToEdit(transaction);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setTransactionToEdit(null);
    setIsModalOpen(false);
  };

  return (
    <div className="page-content transactions-page animate-fade-in">
      <div className="transactions-header">
        <h2 className="section-title">Transactions</h2>
        {isAdmin && (
          <button className="btn btn-primary" onClick={() => handleOpenModal()}>
            <Plus size={18} /> Add Transaction
          </button>
        )}
      </div>

      <div className="glass-panel p-4">
        <TransactionFilters 
          searchTerm={searchTerm} setSearchTerm={setSearchTerm}
          categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter}
          typeFilter={typeFilter} setTypeFilter={setTypeFilter}
        />
        
        <TransactionList 
          transactions={filteredTransactions} 
          onEdit={handleOpenModal} 
        />
      </div>

      <TransactionFormModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        transactionToEdit={transactionToEdit} 
      />
    </div>
  );
};
