import React from 'react';
import axios from 'axios';
import './Footer.css';

// A chave da API precisa estar aqui para o botão funcionar
const API_KEY = '7ded0e3e'; 

const Footer = () => {
  
  const testApiConnection = async () => {
    alert("Testando conexão com a API...");
    try {
      const response = await axios.get(`https://api.hgbrasil.com/finance?format=json-cors&key=${API_KEY}`);
      if (response.data && response.data.results && response.data.results.currencies) {
        alert("Conexão com a API bem-sucedida! Dados recebidos.");
      } else {
        alert("Conexão com a API OK, mas os dados recebidos têm um formato inesperado.");
      }
    } catch (error) {
      alert("Falha na conexão com a API. Verifique a chave da API e sua conexão de internet.");
      console.error("Erro ao testar API:", error);
    }
  };

  return (
    <footer className="app-footer">
      <p>Dados fornecidos por HG Brasil.</p>
      <button onClick={testApiConnection} className="api-test-button">
        Testar API
      </button>
    </footer>
  );
};

export default Footer;