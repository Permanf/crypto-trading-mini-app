import React, { useState } from 'react';
import Header from './components/Header';
import TradingPair from './components/TradingPair';
import ConnectWallet from './components/ConnectWallet';
import PriceDisplay from './components/PriceDisplay';
import Chart from './components/Chart';
import RecentActivity from './components/RecentActivity';
import TimeframeSelector from './components/TimeframeSelector';
import PositionDetails from './components/PositionDetails';
import BottomNavigation from './components/BottomNavigation';

function App() {
  const [currentPrice, setCurrentPrice] = useState(113610.07);
  const percentChange = 2.3;

  return (
    <div className="w-[390px] max-h-screen bg-dark-bg text-white pb-32 max-w-md mx-auto relative">
      <Header />
      
      <div className="flex items-center justify-between px-3 py-4 space-x-0">
        <TradingPair />
        <ConnectWallet />
      </div>
      
      <PriceDisplay currentPrice={currentPrice} percentChange={percentChange} />
      
      <div className="py-3">
        <Chart currentPrice={currentPrice} setCurrentPrice={setCurrentPrice} />
      </div>
      
      <RecentActivity />
      
      <TimeframeSelector />
      
      <PositionDetails />
      
      <BottomNavigation />
    </div>
  );
}

export default App;

