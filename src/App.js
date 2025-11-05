import React, { useState } from 'react';
import './App.css';
import WeatherModule from './components/WeatherModule';
import CurrencyConverter from './components/CurrencyConverter';
import QuoteGenerator from './components/QuoteGenerator';

function App() {
  const [active, setActive] = useState('Weather');

  return (
    <div className="App" style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
      <h1>InfoHub</h1>
      <div style={{ marginBottom: 16 }}>
        <button onClick={() => setActive('Weather')} style={{ marginRight: 8 }} aria-pressed={active === 'Weather'}>Weather</button>
        <button onClick={() => setActive('Currency')} style={{ marginRight: 8 }} aria-pressed={active === 'Currency'}>Currency</button>
        <button onClick={() => setActive('Quotes')} aria-pressed={active === 'Quotes'}>Quotes</button>
      </div>

      <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8, maxWidth: 640 }}>
        {active === 'Weather' && <WeatherModule />}
        {active === 'Currency' && <CurrencyConverter />}
        {active === 'Quotes' && <QuoteGenerator />}
      </div>
    </div>
  );
}

export default App;
