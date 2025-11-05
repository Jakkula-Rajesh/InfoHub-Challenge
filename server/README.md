# Server (Express) — InfoHub

This small Express server provides three endpoints used by the React client:

- GET /api/quote — returns a random quote from a local list
- GET /api/weather?q=City — calls OpenWeatherMap and returns simplified weather
- GET /api/currency?amount=100 — returns conversion of INR amount to USD/EUR using exchangerate.host

## Setup

1. Install dependencies

```powershell
cd C:\Users\jakku\infohub-challenge\server
npm install
```

2. Add your OpenWeatherMap API key

```powershell
copy .env.example .env
# edit .env and set OPENWEATHER_API_KEY=your_key_here
```

3. Start the server

```powershell
npm start
# server listens on PORT (defaults to 3001)
```

## Notes
- The server logs errors to console and returns simple JSON errors with HTTP 500 where applicable.
- Currency rates are fetched from exchangerate.host (free, no API key required).
