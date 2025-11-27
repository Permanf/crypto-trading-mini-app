# Crypto Trading Mini App

A React-based cryptocurrency trading interface with wallet connection, real-time price charts, and trading capabilities.

## Features

- **Connect Wallet**: Simulate wallet connection with mock address display
- **Real-Time Price Chart**: Interactive price chart with simulated live updates
- **Trading Interface**: Long/Short trading buttons with margin and leverage controls
- **Recent Activity Feed**: Display recent trading activities
- **Responsive Design**: Mobile-first design with dark theme
- **Bottom Navigation**: Easy navigation between Trade, Positions, Rewards, and Profile

## Technologies

- React 18
- Vite 5
- Tailwind CSS
- Lightweight Charts (TradingView)

## Installation

```bash
npm install
```

## Running the App

```bash
npm run dev
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```
wallet-connection-app/
├── index.html              # Entry HTML file (Vite)
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS config
├── postcss.config.js       # PostCSS config
├── package.json            # Dependencies
└── src/
    ├── index.jsx           # React entry point
    ├── index.css           # Global styles
    ├── App.jsx             # Main app component
    └── components/
        ├── Header.jsx
        ├── ConnectWallet.jsx
        ├── TradingPair.jsx
        ├── PriceDisplay.jsx
        ├── Chart.jsx
        ├── RecentActivity.jsx
        ├── TimeframeSelector.jsx
        ├── PositionDetails.jsx
        └── BottomNavigation.jsx
```

## Features Details

### Connect Wallet Component
- Click to simulate wallet connection
- Displays truncated wallet address (0xAbC...def1)
- Shows mock balance when connected
- Toggle connection status

### Chart Component
- Uses TradingView's lightweight-charts library
- Displays mock price data
- Simulates real-time price updates every 2 seconds
- Interactive time axis with 1-minute intervals
- Smooth animations and transitions

### Trading Interface
- Timeframe selector (15S, 1M, 1H, 1D)
- Margin and leverage controls
- Long/Short trading buttons
- Recent activity feed showing user trades

