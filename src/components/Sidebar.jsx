import React from 'react';
import { LayoutDashboard, Receipt, PieChart } from 'lucide-react';
import './Sidebar.css';

export const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'insights', label: 'Insights', icon: PieChart },
  ];

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-logo" style={{ gap: '1rem', display: 'flex', alignItems: 'center' }}>
        <img src="/zorvyn_favicon.svg" alt="Zorvyn Finance Logo" style={{ height: '32px', width: 'auto', objectFit: 'contain' }} />
        <h2>Zorvyn Finance</h2>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};
