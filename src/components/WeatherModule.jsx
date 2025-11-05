import React, { useEffect, useState } from 'react';
import Spinner from './Spinner';

export default function WeatherModule() {
  const [data, setData] = useState(null);
  const [city, setCity] = useState('London');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (q = city) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/weather?q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error('Bad response');
      const body = await res.json();
      setData(body.weather);
    } catch (err) {
      setError('Could not load weather.');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <h2>Weather</h2>
      <div style={{ marginBottom: 12 }}>
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
        <button onClick={() => fetchWeather(city)} style={{ marginLeft: 8 }}>Refresh</button>
      </div>

      {loading && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Spinner size={20} />
          <span>Loading weather...</span>
        </div>
      )}
      {error && <div style={{ color: 'crimson' }}>{error}</div>}

      {data && (
        <div>
          <div><strong>City:</strong> {data.city}</div>
          <div><strong>Temperature:</strong> {data.temperature} °C</div>
          <div><strong>Condition:</strong> {data.description}</div>
        </div>
      )}
    </div>
  );
}
