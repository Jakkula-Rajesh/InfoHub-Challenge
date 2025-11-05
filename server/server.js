const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Simple quotes array for /api/quote
const quotes = [
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Success is not final; failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" }
];

app.get('/api/quote', (req, res) => {
  try {
    const idx = Math.floor(Math.random() * quotes.length);
    res.json({ quote: quotes[idx] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not fetch quote.' });
  }
});

app.get('/api/weather', async (req, res) => {
  // Accept optional ?q=City (defaults to London)
  const city = req.query.q || 'London';
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'OpenWeather API key not configured on server.' });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    const response = await axios.get(url);
    const data = response.data;
    const simplified = {
      city: data.name,
      temperature: data.main && data.main.temp,
      description: data.weather && data.weather[0] && data.weather[0].description
    };
    res.json({ weather: simplified });
  } catch (err) {
    console.error('Weather fetch error', err?.response?.data || err.message);
    res.status(500).json({ error: 'Could not fetch weather data.' });
  }
});

app.get('/api/currency', async (req, res) => {
  // Expect ?amount=100 (INR). Default to 1.
  let amount = parseFloat(req.query.amount);
  if (Number.isNaN(amount) || amount <= 0) amount = 1;

  try {
    // Use exchangerate.host (free, no key)
    const url = `https://api.exchangerate.host/latest?base=INR&symbols=USD,EUR`;
    const response = await axios.get(url);
    const rates = response.data && response.data.rates;
    if (!rates) throw new Error('No rates returned');

    const usd = +(rates.USD * amount).toFixed(4);
    const eur = +(rates.EUR * amount).toFixed(4);

    res.json({ amountINR: amount, usd, eur, rates });
  } catch (err) {
    console.error('Currency fetch error', err?.response?.data || err.message);
    res.status(500).json({ error: 'Could not fetch currency rates.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
