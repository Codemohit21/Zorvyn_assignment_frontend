import React from 'react';
import { Search } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';
import './TransactionsComponents.css';

export const TransactionFilters = ({ 
  searchTerm, setSearchTerm, 
  categoryFilter, setCategoryFilter, 
  typeFilter, setTypeFilter 
}) => {

  return (
    <div className="filters-container">
      <div className="search-box">
        <Search size={18} className="search-icon" />
        <input 
          type="text" 
          placeholder="Search transactions..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="filter-group">
        <select 
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        
        <select 
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Types</option>
          <option value="income">Income Only</option>
          <option value="expense">Expense Only</option>
        </select>
      </div>
    </div>
  );
};
