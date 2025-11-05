# InfoHub — ByteXL Coding Challenge

Small full-stack single-page app that brings together three utilities:

- Real-time Weather (via OpenWeatherMap)
- Currency Converter (INR → USD / EUR using exchangerate.host)
- Motivational Quote Generator (local quotes)

This repo contains a React client (Create React App) and a Node/Express backend in `server/` that exposes three endpoints under `/api`.

## Quick start (local)

1. Install dependencies for server and client.

```powershell
cd C:\Users\jakku\infohub-challenge\server
npm install
cd ..
npm install
```

2. Configure OpenWeather API key for the server.

```powershell
cd C:\Users\jakku\infohub-challenge\server
copy .env.example .env
# Then open .env and set OPENWEATHER_API_KEY=your_key_here
```

3. Start the backend, then the frontend (order matters because CRA proxies /api to the server):

```powershell
# Terminal 1 - start server
cd C:\Users\jakku\infohub-challenge\server
npm start

# Terminal 2 - start client
cd C:\Users\jakku\infohub-challenge
npm start
```

4. Open http://localhost:3000 in the browser. Use the tabs to switch between Weather, Currency, and Quotes. Weather uses the server to call OpenWeatherMap.

## Project structure

- `server/` — Node/Express backend
  - `server.js` — main server file (endpoints: `/api/quote`, `/api/weather`, `/api/currency`)
  - `.env.example` — example env (put API key in `.env`)

- `src/` — React client
  - `src/components/WeatherModule.jsx`
  - `src/components/CurrencyConverter.jsx`
  - `src/components/QuoteGenerator.jsx`
  - `src/App.js` — tabbed SPA shell

## Deployment notes

Two simple deployment patterns:

Option A — Deploy frontend and backend separately
- Deploy the React app to Vercel, Netlify, or GitHub Pages (build static files).
- Deploy the `server/` to Render, Heroku, Railway, or any Node host (ensure environment variable `OPENWEATHER_API_KEY` is set).
- Configure the frontend to call the production server URL (set REACT_APP_API_URL or use proxy during dev).

Option B — Deploy as a single repo with serverless functions
- Move server endpoints into a serverless function folder (e.g., `api/`) for Vercel/Netlify functions. Vercel will automatically route `/api/*` to serverless functions.
- Adjust the code as necessary to use serverless function handlers (this repo currently uses a standalone Express server).

### Vercel deployment (recommended approaches)

Option 1 — Separate deployments (quick)
- Deploy the React app on Vercel as a static build (project root or a `client/` subfolder). Build command: `npm run build`. Output directory: `build`.
- Deploy the Express `server/` to Railway, Render, Heroku, or any Node host. Set the environment variable `OPENWEATHER_API_KEY` on the host.
- Point your frontend API calls to the deployed server URL (set REACT_APP_API_BASE or update fetch paths).

Option 2 — Single repo on Vercel using Serverless functions (no separate server)
- Move the endpoint logic into Vercel serverless functions under an `/api` directory (for example: `api/weather.js`, `api/currency.js`, `api/quote.js`). Each file should export a handler `(req, res) => { ... }` and use serverless-compatible fetch/axios calls.
- Remove or ignore `server/server.js` for the Vercel deployment; keep it for local/alternative deployments.
- Set the OpenWeather API key in Vercel dashboard as an Environment Variable (e.g., OPENWEATHER_API_KEY).

Notes:
- Serverless functions have cold-starts and execution time limits; for free personal demos they're usually fine for simple APIs.
- I can prepare Vercel-compatible `api/*.js` handlers for you if you want — say the word and I will convert the Express routes into serverless functions and add a `vercel.json` example.

## Next improvements (suggested)
- Add unit tests for server endpoints (Jest + supertest).
- Replace local quotes with a real quotes API.
- Add CI to run tests and linting.

If you want, I can implement any of these next steps and prepare the Vercel deployment config.
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
