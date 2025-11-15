import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import StocksElite from './pages/StocksElite';
import CryptoVault from './pages/CryptoVault';
import CommoditiesForge from './pages/CommoditiesForge';
import ForexNexus from './pages/ForexNexus';
import NewsFusion from './pages/NewsFusion';
import ApiKeysModal from './components/ApiKeysModal';
import { useApiKeys } from './hooks/useApiKeys';
import { ApiKeysProvider } from './contexts/ApiKeysContext';
import PortfolioSimulator from './pages/PortfolioSimulator';
import About from './pages/About';

const App: React.FC = () => {
  const { keys, setKeys, keysLoaded } = useApiKeys();
  const apiKeysSet = keys.alphaVantage && keys.coinGecko;

  return (
    <ApiKeysProvider value={{ keys, setKeys, keysLoaded }}>
      <HashRouter>
        <div className="min-h-screen bg-black font-sans">
          <Header />
          <main className="pt-20">
            {keysLoaded && !apiKeysSet && <ApiKeysModal />}
            {keysLoaded && apiKeysSet ? (
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/stocks" element={<StocksElite />} />
                <Route path="/crypto" element={<CryptoVault />} />
                <Route path="/commodities" element={<CommoditiesForge />} />
                <Route path="/forex" element={<ForexNexus />} />
                <Route path="/portfolio" element={<PortfolioSimulator />} />
                <Route path="/news" element={<NewsFusion />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            ) : (
               <div className="flex justify-center items-center h-[calc(100vh-80px)]">
                {keysLoaded && <p className="text-2xl text-yellow-400">Please set your API keys to use the application.</p>}
               </div>
            )}
          </main>
        </div>
      </HashRouter>
    </ApiKeysProvider>
  );
};

export default App;