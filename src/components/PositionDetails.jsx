import React from 'react';

const pillClasses =
  'h-[28px] rounded-[8px] px-2 border border-[#2B2B2B] bg-[#1A1A1A] text-xs font-semibold text-gray-200/90 tracking-wide shadow-inner shadow-black/40';

const PositionDetails = () => {
  return (
    <div className="px-4 pt-6 pb-5 mt-6 rounded-t-3xl border border-[#1F1F1F] bg-[#111111] border-b-0">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="text-xs font-normal text-[#FFFFFF80]/50">
          Position details
        </span>
        <div className="flex flex-wrap items-center gap-3 text-gray-200">
          <button className={pillClasses}>Margin $10</button>
          <button className={`${pillClasses} flex items-center gap-1`}>
            Leverage 10x
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <button className="w-5 h-5 flex items-center justify-center text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button className="h-[36px] rounded-[10px] text-[14px] font-semibold tracking-wide text-[#97FCA6] bg-[#97FCA61A]/10 hover:translate-y-0.5 transition-transform">
          Long
        </button>
        <button className="h-[36px] rounded-[10px] text-[14px] font-semibold tracking-wide text-[#FF8A7A] bg-gradient-to-b from-[#3A1814] to-[#2A0E0C] hover:translate-y-0.5 transition-transform">
          Short
        </button>
      </div>
    </div>
  );
};

export default PositionDetails;

