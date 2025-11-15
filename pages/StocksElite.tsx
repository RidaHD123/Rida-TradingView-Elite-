import React, { useState, useEffect, useCallback } from 'react';
import { fetchStockQuotes, fetchStockTimeSeries } from '../services/financialService';
import { getTrendPrediction } from '../services/geminiService';
import { useApiKeysContext } from '../contexts/ApiKeysContext';
import { StockData, StockTimeSeriesData } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import ReusableLineChart from '../components/LineChart';

const StocksElite: React.FC = () => {
  const [stocks, setStocks] = useState<StockData[]>([]);
  const [selectedStock, setSelectedStock] = useState<StockData | null>(null);
  const [timeSeries, setTimeSeries] = useState<StockTimeSeriesData[]>([]);
  const [aiPrediction, setAiPrediction] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [loadingChart, setLoadingChart] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);
  const { keys } = useApiKeysContext();

  const fetchData = useCallback(() => {
    setLoading(true);
    fetchStockQuotes(keys.alphaVantage)
      .then(data => {
        setStocks(data);
        if (data.length > 0 && !selectedStock) {
          handleSelectStock(data[0]);
        }
      })
      .finally(() => setLoading(false));
  }, [keys.alphaVantage, selectedStock]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000); // Refresh every minute
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectStock = async (stock: StockData) => {
    setSelectedStock(stock);
    setLoadingChart(true);
    setAiPrediction('');
    setTimeSeries([]);
    const seriesData = await fetchStockTimeSeries(stock.symbol, keys.alphaVantage);
    setTimeSeries(seriesData);
    setLoadingChart(false);
  };
  
  const handleGetPrediction = async () => {
    if (!selectedStock || timeSeries.length === 0) return;
    setLoadingAi(true);
    const prediction = await getTrendPrediction(selectedStock.symbol, timeSeries);
    setAiPrediction(prediction);
    setLoadingAi(false);
  };

  const chartData = timeSeries.map(d => ({ name: new Date(d.date).toLocaleTimeString(), price: parseFloat(d.close) }));

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">Stocks Elite</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-gray-900/50 p-4 rounded-lg border border-yellow-500/20">
          <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Tech & AI Giants</h2>
          {loading ? <LoadingSpinner /> : (
            <div className="overflow-x-auto max-h-[800px]">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="p-2">Symbol</th>
                    <th className="p-2">Price</th>
                    <th className="p-2">Change</th>
                  </tr>
                </thead>
                <tbody>
                  {stocks.map(stock => {
                    const isPositive = parseFloat(stock.change) >= 0;
                    return (
                      <tr
                        key={stock.symbol}
                        onClick={() => handleSelectStock(stock)}
                        className={`cursor-pointer border-b border-gray-800 hover:bg-yellow-500/10 ${selectedStock?.symbol === stock.symbol ? 'bg-yellow-500/10' : ''}`}
                      >
                        <td className="p-2 font-bold">{stock.symbol}</td>
                        <td className="p-2">${stock.price}</td>
                        <td className={`p-2 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>{stock.change} ({stock.changePercent})</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="lg:col-span-2 space-y-8">
          {loadingChart ? <LoadingSpinner /> : selectedStock && <ReusableLineChart data={chartData} dataKey="price" title={`${selectedStock.symbol} - Intraday (5min)`} />}
          {selectedStock && (
            <div className="bg-gray-900/50 p-4 rounded-lg border border-yellow-500/20">
              <h3 className="text-xl font-bold text-yellow-400 mb-2">Rida AI Predictor</h3>
              <button onClick={handleGetPrediction} disabled={loadingAi || loadingChart} className="bg-gradient-to-r from-yellow-500 to-yellow-700 text-black font-bold py-2 px-4 rounded-lg hover:shadow-lg hover:shadow-yellow-500/40 transition-shadow duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                {loadingAi ? 'Analyzing...' : `Get Trend for ${selectedStock.symbol}`}
              </button>
              {loadingAi && <LoadingSpinner />}
              {aiPrediction && <p className="text-gray-300 mt-4 whitespace-pre-wrap">{aiPrediction}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StocksElite;
