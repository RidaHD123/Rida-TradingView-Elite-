import React, { useState, useEffect } from 'react';
import { fetchForexData } from '../services/financialService';
import { ForexData } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

const ForexNexus: React.FC = () => {
  const [forexRates, setForexRates] = useState<ForexData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const data = await fetchForexData();
      setForexRates(data);
      setLoading(false);
    };
    getData();
  }, []);

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">Forex Nexus</h1>
      <p className="text-gray-400 mb-8 max-w-2xl">
        Live foreign exchange rates for key currency pairs. (Note: Data on this page is for demonstration purposes.)
      </p>
      {loading ? <LoadingSpinner /> : (
        <div className="bg-gray-900/50 p-4 rounded-lg border border-yellow-500/20">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700 text-yellow-400">
                  <th className="p-4">Currency Pair</th>
                  <th className="p-4">Exchange Rate</th>
                </tr>
              </thead>
              <tbody>
                {forexRates.map(rate => (
                  <tr key={`${rate.from}-${rate.to}`} className="border-b border-gray-800 hover:bg-yellow-500/10">
                    <td className="p-4 font-bold">{rate.from} / {rate.to}</td>
                    <td className="p-4 text-lg">{rate.rate.toFixed(4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ForexNexus;
