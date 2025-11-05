import React, { useState } from 'react';
import Spinner from './Spinner';

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(100);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const convert = async (e) => {
    e && e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch(`/api/currency?amount=${encodeURIComponent(amount)}`);
      if (!res.ok) throw new Error('Bad response');
      const body = await res.json();
      setResult(body);
    } catch (err) {
      setError('Could not convert currency.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Currency Converter (INR → USD / EUR)</h2>
      <form onSubmit={convert} style={{ marginBottom: 12 }}>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} min="0" />
        <button type="submit" style={{ marginLeft: 8 }}>💱 Convert</button>
      </form>

      {loading && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Spinner size={20} />
          <span>Converting...</span>
        </div>
      )}
      {error && <div style={{ color: 'crimson' }}>{error}</div>}

      {result && (
        <div>
          <div><strong>INR:</strong> {result.amountINR}</div>
          <div><strong>USD:</strong> {result.usd}</div>
          <div><strong>EUR:</strong> {result.eur}</div>
        </div>
      )}
    </div>
  );
}
