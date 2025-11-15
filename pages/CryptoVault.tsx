import React, { useState, useEffect, useCallback } from 'react';
import { fetchCryptoData, fetchCryptoOHLC } from '../services/financialService';
import { CryptoData, CryptoOHLCData } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import ReusableLineChart from '../components/LineChart';

const CryptoVault: React.FC = () => {
  const [cryptos, setCryptos] = useState<CryptoData[]>([]);
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoData | null>(null);
  const [history, setHistory] = useState<CryptoOHLCData[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingChart, setLoadingChart] = useState(false);

  const fetchData = useCallback(() => {
    setLoading(true);
    fetchCryptoData()
      .then(data => {
        setCryptos(data);
        if (data.length > 0 && !selectedCrypto) {
          handleSelectCrypto(data[0]);
        }
      })
      .finally(() => setLoading(false));
  }, [selectedCrypto]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000); // Refresh every minute
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectCrypto = async (crypto: CryptoData) => {
    setSelectedCrypto(crypto);
    setLoadingChart(true);
    setHistory([]);
    const historyData = await fetchCryptoOHLC(crypto.id);
    setHistory(historyData);
    setLoadingChart(false);
  };
  
  const chartData = history.map(h => ({ name: new Date(h.timestamp).toLocaleDateString(), price: h.close }));
  
  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">Crypto Vault</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-gray-900/50 p-4 rounded-lg border border-yellow-500/20">
          <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Top Coins</h2>
          {loading ? <LoadingSpinner /> : (
            <div className="overflow-x-auto max-h-[800px]">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="p-2">Name</th>
                    <th className="p-2">Price</th>
                    <th className="p-2">24h %</th>
                  </tr>
                </thead>
                <tbody>
                  {cryptos.map(crypto => {
                    const isPositive = crypto.price_change_percentage_24h >= 0;
                    return (
                      <tr
                        key={crypto.id}
                        onClick={() => handleSelectCrypto(crypto)}
                        className={`cursor-pointer border-b border-gray-800 hover:bg-yellow-500/10 ${selectedCrypto?.id === crypto.id ? 'bg-yellow-500/10' : ''}`}
                      >
                        <td className="p-2 font-bold flex items-center">
                          <img src={crypto.image} alt={crypto.name} className="w-6 h-6 mr-2 rounded-full"/>
                          {crypto.name}
                        </td>
                        <td className="p-2">${crypto.current_price.toLocaleString()}</td>
                        <td className={`p-2 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>{crypto.price_change_percentage_24h.toFixed(2)}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="lg:col-span-2">
          {loadingChart ? <LoadingSpinner /> : selectedCrypto && <ReusableLineChart data={chartData} dataKey="price" title={`${selectedCrypto.name} - 90 Day Price History`} />}
        </div>
      </div>
    </div>
  );
};

export default CryptoVault;