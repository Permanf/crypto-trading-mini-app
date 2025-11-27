import React, { useState } from 'react';

const ConnectWallet = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState('15,000.00');

  const handleConnect = () => {
    if (!isConnected) {
      const mockAddress = '0xAbC...def1';
      setAddress(mockAddress);
      setIsConnected(true);
    } else {
      setIsConnected(false);
      setAddress('');
    }
  };

  if (isConnected) {
    return (
      <button
        onClick={handleConnect}
        className="flex items-center w-[111px] h-[36px] rounded-[12px] border border-[#2A2A2A] bg-[#0D0D0D] shadow-[0_8px_18px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        <div className="flex items-center gap-1 px-1 h-full">
          <div className="w-4 h-4 rounded-full bg-gradient-to-b from-[#4CB5FF] to-[#1F63F1] border border-[#7BCCFF]/30 flex items-center justify-center shadow-[0_4px_10px_rgba(76,181,255,0.4)]">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
              <path
                d="M14.5 9.5h-3.3a1.2 1.2 0 100 2.4h1.6a1.2 1.2 0 010 2.4H9.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M12 7.5v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-[14px] font-semibold text-white tracking-tight">{balance}</span>
          <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        
        <div className="h-full w-14 bg-gradient-to-b from-[#D4FF5C] via-[#C4F04D] to-[#9ED944] flex items-center justify-center border-l border-white/10">
          <svg className="w-5 h-5 text-[#1A2410]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M5 7a3 3 0 013-3h8a3 3 0 013 3v10a3 3 0 01-3 3H8a3 3 0 01-3-3V7z" />
            <circle cx="16" cy="12" r="1.5" fill="#1A2410" opacity="0.6" />
            <path d="M6 11h12v2H6z" fill="#1A2410" opacity="0.15" />
          </svg>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={handleConnect}
      className="w-[111px] h-[36px] rounded-[12px] bg-gradient-to-r from-[#1B3311] via-[#2D4C14] to-[#18250C] border border-[#334118] text-xs font-semibold text-[#97FCA6]"
    >
      Connect Wallet
    </button>
  );
};

export default ConnectWallet;

