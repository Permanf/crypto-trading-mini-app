import React, { useState } from 'react';

const timeframes = ['15S', '1M', '1H', '1D'];

const TimeframeSelector = () => {
  const [selected, setSelected] = useState('1M');

  return (
    <div className="px-5 py-4">
      <div className="grid grid-cols-4 gap-2">
        {timeframes.map((tf) => (
          <button
            key={tf}
            onClick={() => setSelected(tf)}
            className={`rounded-2xl text-sm font-semibold py-3 border transition-all ${
              selected === tf
                ? 'border-[#EC6633] bg-[#1E1E1E] text-white'
                : 'border-[#1F1F1F] bg-[#131313] text-gray-400'
            }`}
          >
            {tf}
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {[0, 1, 2, 3, 4].map((dot) => (
          <span
            key={dot}
            className={`h-1 rounded-full transition-all ${
              dot === 1 ? 'w-8 bg-[#ECBD75]' : 'w-2 bg-[#2A2A2A]'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TimeframeSelector;

