import React, { useEffect, useRef, useState } from 'react';
import { createChart } from 'lightweight-charts';

const Chart = ({ currentPrice, setCurrentPrice }) => {
  const chartContainerRef = useRef(null);
  const chartRef = useRef(null);
  const seriesRef = useRef(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: '#1A1A1A' },
        textColor: '#9CA3AF',
      },
      grid: {
        vertLines: { color: '#252525' },
        horzLines: { color: '#252525' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 280,
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
        borderColor: '#252525',
      },
      rightPriceScale: {
        borderColor: '#252525',
      },
    });

    chartRef.current = chart;

    const lineSeries = chart.addLineSeries({
      color: '#FF9500',
      lineWidth: 2,
      crosshairMarkerVisible: true,
      crosshairMarkerRadius: 4,
      priceLineVisible: true,
      lastValueVisible: true,
    });

    seriesRef.current = lineSeries;

    const generateInitialData = () => {
      const data = [];
      const basePrice = 15050;
      const now = new Date();
      now.setHours(16, 0, 0, 0);
      
      for (let i = 0; i < 60; i++) {
        const time = new Date(now.getTime() + i * 60 * 1000);
        const randomChange = (Math.random() - 0.5) * 40;
        const price = basePrice + randomChange + Math.sin(i / 10) * 20;
        
        data.push({
          time: Math.floor(time.getTime() / 1000),
          value: parseFloat(price.toFixed(2)),
        });
      }
      return data;
    };

    const initialData = generateInitialData();
    lineSeries.setData(initialData);
    
    setCurrentPrice(initialData[initialData.length - 1].value);

    const interval = setInterval(() => {
      const lastDataPoint = initialData[initialData.length - 1];
      const newTime = lastDataPoint.time + 60;
      const lastPrice = lastDataPoint.value;
      const randomChange = (Math.random() - 0.48) * 5;
      const newPrice = parseFloat((lastPrice + randomChange).toFixed(2));
      
      const newDataPoint = {
        time: newTime,
        value: newPrice,
      };
      
      initialData.push(newDataPoint);
      
      if (initialData.length > 60) {
        initialData.shift();
      }
      
      lineSeries.setData(initialData);
      setCurrentPrice(newPrice);
    }, 2000);

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(interval);
      chart.remove();
    };
  }, [setCurrentPrice]);

  return (
    <div className="relative w-full bg-gradient-to-b from-[#101010] via-[#080808] to-[#050505] shadow-[0_25px_55px_rgba(2,2,2,0.85)] overflow-hidden">
      <div className="absolute inset-x-6 top-1/3 h-px bg-gradient-to-r from-transparent via-[#3A5E2E] to-transparent opacity-40 pointer-events-none" />
      <div ref={chartContainerRef} className="w-full overflow-hidden" />

      {currentPrice && (
        <div className="absolute top-6 right-5 px-3 py-1.5 bg-[#142712] text-[#A4FF7E] font-semibold text-sm border border-[#274218] shadow-[0_6px_14px_rgba(20,39,18,0.7)]">
          {currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
      )}
    </div>
  );
};

export default Chart;

