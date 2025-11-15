import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TickerTape from '../components/TickerTape';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchStockQuotes } from '../services/financialService';
import { fetchCryptoData } from '../services/financialService';
import { useApiKeysContext } from '../contexts/ApiKeysContext';
import { StockData, CryptoData } from '../types';
import { ArrowRightIcon, ChartBarIcon, CurrencyDollarIcon, GlobeAltIcon, BeakerIcon } from '@heroicons/react/24/outline';


const MarketCard: React.FC<{ title: string; link: string; icon: React.ReactNode }> = ({ title, link, icon }) => (
    <Link to={link} className="bg-gray-900 p-6 rounded-lg border border-yellow-500/30 hover:border-yellow-500 hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-300 transform hover:-translate-y-1 group">
        <div className="flex items-center justify-between">
            <div>
                <div className="text-yellow-400 w-12 h-12 mb-4 group-hover:scale-110 transition-transform">{icon}</div>
                <h3 className="text-xl font-bold text-white">{title}</h3>
            </div>
            <ArrowRightIcon className="w-6 h-6 text-gray-500 group-hover:text-yellow-400 transition-colors" />
        </div>
    </Link>
);


const Home: React.FC = () => {
  const [stocks, setStocks] = useState<StockData[]>([]);
  const [cryptos, setCryptos] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState(true);
  const { keys } = useApiKeysContext();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const stockData = await fetchStockQuotes(keys.alphaVantage);
      const cryptoData = await fetchCryptoData();
      setStocks(stockData);
      setCryptos(cryptoData);
      setLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 60000); // Refresh every minute
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keys.alphaVantage]);

  return (
    <div>
      {loading ? <div className="h-10"><LoadingSpinner/></div> : <TickerTape stocks={stocks} cryptos={cryptos} />}
      <div className="container mx-auto p-4 md:p-8">
        <section className="text-center my-12 md:my-20">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">Rida TradingView Elite</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Your all-in-one dashboard for mastering the global financial markets. Real-time data, AI-powered insights, and elite tools at your fingertips.
          </p>
        </section>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <MarketCard title="Stocks Elite" link="/stocks" icon={<ChartBarIcon />} />
            <MarketCard title="Crypto Vault" link="/crypto" icon={<CurrencyDollarIcon />} />
            <MarketCard title="Commodities Forge" link="/commodities" icon={<BeakerIcon />} />
            <MarketCard title="Forex Nexus" link="/forex" icon={<GlobeAltIcon />} />
            <div className="md:col-span-2 lg:col-span-1">
                <MarketCard title="News Fusion" link="/news" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12"><path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" /></svg>} />
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
