// src/components/Converter.js
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from 'chart.js';
import { FaLongArrowAltRight, FaSyncAlt } from 'react-icons/fa';
import './Converter.css';
import './Spinner.css';

// Registro dos componentes do Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const API_KEY = '7ded0e3e'; // Sua chave da API

const Converter = () => {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('BRL');
  const [toCurrency, setToCurrency] = useState('EUR'); // Mudei para EUR para testar o seu caso
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [rates, setRates] = useState({});
  const [chartData, setChartData] = useState({ datasets: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRates = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`https://api.hgbrasil.com/finance?format=json-cors&key=${API_KEY}`);
      const data = response.data.results.currencies;
      const fetchedRates = {
        USD: data.USD.buy, EUR: data.EUR.buy, GBP: data.GBP.buy, BRL: 1,
      };
      setRates(fetchedRates);
      setChartData({
        labels: ['Real (BRL)', 'Dólar (USD)', 'Euro (EUR)', 'Libra (GBP)'],
        datasets: [{
          label: 'Valor de Compra em BRL',
          data: [1, data.USD.buy, data.EUR.buy, data.GBP.buy],
          backgroundColor: ['#38A169', '#4299e1', '#63b3ed', '#90cdf4'],
          borderRadius: 4,
        }],
      });
    } catch (err) {
      setError('Não foi possível carregar as cotações. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  useEffect(() => {
    if (rates[fromCurrency] && rates[toCurrency]) {
      // ===== LÓGICA DA CONVERSÃO CORRIGIDA AQUI =====
      const amountInBRL = amount * rates[fromCurrency];
      const result = amountInBRL / rates[toCurrency];
      setConvertedAmount(result.toFixed(2));
      // ===============================================
    }
  }, [amount, fromCurrency, toCurrency, rates]);

  const switchCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  if (error) {
    return <div className="converter-card error-card">
      <p>{error}</p>
      <button onClick={fetchRates}><FaSyncAlt /> Tentar Novamente</button>
    </div>
  }

  return (
    <div className="converter-card">
      <h2>Conversor de Moedas</h2>
      <div className="converter-body">
        <div className="input-group">
          <label>Valor</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div className="select-group">
          <label>De</label>
          <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
            <option value="BRL">BRL</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
        </div>
        <button className="switch-btn" onClick={switchCurrencies}><FaSyncAlt /></button>
        <div className="select-group">
          <label>Para</label>
          <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
            <option value="BRL">BRL</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
        </div>
      </div>
      <div className="result">
        <span>{amount} {fromCurrency}</span>
        <FaLongArrowAltRight />
        <span>{convertedAmount} {toCurrency}</span>
      </div>
      <div className="chart-container">
        <Bar data={chartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
      </div>
    </div>
  );
};

export default Converter;