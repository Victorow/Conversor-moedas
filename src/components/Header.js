import React from 'react';
import './Header.css';
import { FaSun, FaMoon } from 'react-icons/fa'; // Removemos o ícone FaExchangeAlt

const Header = ({ currentTheme, toggleTheme }) => {
  return (
    <header className="app-header">
      {/* O div do logo foi removido para deixar o espaço vazio */}
      <div className="logo-placeholder"></div>
      <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
        {currentTheme === 'light' ? <FaMoon /> : <FaSun />}
      </button>
    </header>
  );
};

export default Header;