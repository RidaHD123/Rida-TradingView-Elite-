import React from 'react';
import type { StockData, CryptoData } from '../types';

interface TickerTapeProps {
  stocks: StockData[];
  cryptos: CryptoData[];
}

const TickerItem: React.FC<{ label: string; value: string; change: number }> = ({ label, value, change }) => {
  const isPositive = change >= 0;
  const color = isPositive ? 'text-green-400' : 'text-red-400';
  const changeSymbol = isPositive ? '▲' : '▼';

  return (
    <div className="inline-flex items-center mx-4">
      <span className="font-bold text-white mr-2">{label}</span>
      <span className="text-gray-300 mr-2">{value}</span>
      <span className={`${color}`}>{changeSymbol} {Math.abs(change).toFixed(2)}%</span>
    </div>
  );
};

const TickerTape: React.FC<TickerTapeProps> = ({ stocks, cryptos }) => {
  const tickerItems = [
    ...stocks.map(s => ({ label: s.symbol, value: `$${s.price}`, change: parseFloat(s.changePercent) })),
    ...cryptos.map(c => ({ label: c.symbol.toUpperCase(), value: `$${c.current_price.toLocaleString()}`, change: c.price_change_percentage_24h }))
  ];

  return (
    <div className="bg-gray-900 border-y border-yellow-500/30 overflow-hidden relative h-10 w-full">
      <div className="absolute top-0 left-0 h-full flex items-center animate-marquee whitespace-nowrap">
        {tickerItems.map((item, index) => <TickerItem key={index} {...item} />)}
      </div>
      <div className="absolute top-0 left-full h-full flex items-center animate-marquee2 whitespace-nowrap">
        {tickerItems.map((item, index) => <TickerItem key={index} {...item} />)}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee2 50s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default TickerTape;
