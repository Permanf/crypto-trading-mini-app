import React from 'react';

const Header = () => {
  return (
    <header className="flex items-center justify-between px-5 pt-6 pb-3">
      <button className="flex items-center gap-2 px-3 py-2 text-gray-100 text-sm font-medium">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <circle cx="4" cy="10" r="1.5" />
          <circle cx="10" cy="10" r="1.5" />
          <circle cx="16" cy="10" r="1.5" />
        </svg>
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div className="text-center">
        <p className="text-[15px] tracking-[0.35em] text-gray-500 leading-none">
          Mini App
        </p>
      </div>

      <button className="w-10 h-10 flex items-center justify-center text-gray-200 hover:border-[#2A2A2A] transition-colors">
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </header>
  );
};

export default Header;

