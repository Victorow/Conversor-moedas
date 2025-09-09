// src/App.js
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Converter from './components/Converter';
import Footer from './components/Footer';
import './App.css';

function App() {
  // Define o tema padrão com base na preferência do sistema do usuário
  const preferedColorScheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const [theme, setTheme] = useState(preferedColorScheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="App">
      <Header currentTheme={theme} toggleTheme={toggleTheme} />
      <main>
        <Converter />
      </main>
      <Footer />
    </div>
  );
}

export default App;