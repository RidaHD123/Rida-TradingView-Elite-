import React, { useState, useEffect } from 'react';
import { fetchCommoditiesData } from '../services/financialService';
import { CommodityData } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

const CommodityCard: React.FC<{ commodity: CommodityData }> = ({ commodity }) => (
  <div className="bg-gray-900 border border-yellow-500/30 rounded-lg p-6 shadow-lg hover:shadow-yellow-500/20 transition-shadow duration-300 flex flex-col justify-between">
    <div>
      <h3 className="text-2xl font-bold text-yellow-400">{commodity.name} ({commodity.symbol})</h3>
      <p className="text-gray-400">{commodity.unit}</p>
    </div>
    <p className="text-4xl font-light text-white mt-4">${commodity.price.toLocaleString()}</p>
  </div>
);

const CommoditiesForge: React.FC = () => {
  const [commodities, setCommodities] = useState<CommodityData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const data = await fetchCommoditiesData();
      setCommodities(data);
      setLoading(false);
    };
    getData();
  }, []);

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">Commodities Forge</h1>
      <p className="text-gray-400 mb-8 max-w-2xl">
        Tracking the world's most valuable resources. (Note: Data on this page is for demonstration purposes.)
      </p>
      {loading ? <LoadingSpinner /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {commodities.map(commodity => (
            <CommodityCard key={commodity.symbol} commodity={commodity} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommoditiesForge;
