import React from 'react';

const PriceDisplay = ({ currentPrice, percentChange }) => {
  const formattedPrice = currentPrice.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const [whole, decimal] = formattedPrice.split('.');
  const formattedChange = `${percentChange >= 0 ? '+' : '-'}${Math.abs(percentChange)
    .toFixed(1)
    .replace('.', ',')}%`;

  return (
    <div className="flex items-center justify-between px-5 py-3">
      <div className="flex items-end gap-4">
        <div className="flex items-end leading-none gap-1">
          <span className="text-[42px] font-semibold tracking-tight">{whole}</span>
          {decimal && <span className="text-2xl font-semibold text-[#b5b5b5]">.{decimal}</span>}
        </div>
        <span
          className={`text-xl font-semibold ${
            percentChange >= 0 ? 'text-[#66F9A1]' : 'text-red-primary'
          }`}
        >
          {formattedChange}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button className="w-10 h-10 rounded-lg bg-[#101010] border border-[#1d1d1d] flex items-center justify-center shadow-[0_12px_20px_rgba(0,0,0,0.45)]">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
        <button className="w-10 h-10 rounded-lg bg-[#101010] border border-[#1d1d1d] flex items-center justify-center shadow-[0_12px_20px_rgba(0,0,0,0.45)]">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PriceDisplay;

