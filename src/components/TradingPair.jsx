import React from 'react';

const TradingPair = () => {
  return (
    <button className="flex items-center gap-1 h-[36px] px-2 rounded-[12px] border border-[#232323] bg-[#222222]">
      <div className="w-[24px] h-[24px] rounded-2xl bg-[#F7931A] flex items-center justify-center">
        <span className="text-white text-base font-semibold">₿</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold tracking-wide text-white">BTCDEGEN/USDC</span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#191919] border border-[#2a2a2a] text-gray-300">
          100x
        </span>
      </div>
      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
      </svg>
    </button>
  );
};

export default TradingPair;

