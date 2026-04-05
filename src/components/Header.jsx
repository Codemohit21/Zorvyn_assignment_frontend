import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Moon, Sun, Shield, ShieldAlert } from 'lucide-react';
import './Header.css';

export const Header = () => {
  const { role, toggleRole, isDarkMode, toggleTheme } = useFinance();

  return (
    <header className="header glass-panel animate-fade-in">
      <div className="header-left">
        <h1 className="page-title">Overall Financial Summary</h1>
      </div>
      <div className="header-actions">
        {/* Role Switcher */}
        <div className="role-switcher">
          <span className="role-label">Role:</span>
          <button 
            className={`btn ${role === 'Admin' ? 'btn-primary' : 'btn-outline'}`}
            onClick={toggleRole}
            title="Toggle Role (Viewer/Admin)"
          >
            {role === 'Admin' ? <Shield size={16}/> : <ShieldAlert size={16}/>}
            {role}
          </button>
        </div>
        
        <div className="divider"></div>

        {/* Theme Toggle */}
        <button 
          className="btn btn-outline theme-toggle" 
          onClick={toggleTheme}
          title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`}
        >
          {isDarkMode ? '🌞 Light' : '🌙 Dark'}
        </button>
      </div>
    </header>
  );
};
