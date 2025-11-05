import React, { useState } from 'react';
import Spinner from './Spinner';

export default function QuoteGenerator() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchQuote = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/quote');
      if (!res.ok) throw new Error('Bad response');
      const body = await res.json();
      setQuote(body.quote);
    } catch (err) {
      setError('Could not load quote.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Motivational Quote</h2>
      <div style={{ marginBottom: 12 }}>
        <button onClick={fetchQuote}>✨ Get Quote</button>
      </div>
      {loading && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Spinner size={20} />
          <span>Loading quote...</span>
        </div>
      )}
      {error && <div style={{ color: 'crimson' }}>{error}</div>}
      {quote && (
        <blockquote style={{ fontStyle: 'italic' }}>
          “{quote.text}”
          <footer style={{ marginTop: 8, textAlign: 'right' }}>— {quote.author}</footer>
        </blockquote>
      )}
    </div>
  );
}
