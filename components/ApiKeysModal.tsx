import React, { useState } from 'react';
import { useApiKeysContext } from '../contexts/ApiKeysContext';
import { ApiKeys } from '../types';

const ApiKeysModal: React.FC = () => {
  const { keys, setKeys } = useApiKeysContext();
  const [localKeys, setLocalKeys] = useState<ApiKeys>(keys);

  const handleSave = () => {
    setKeys(localKeys);
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalKeys(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="bg-gray-900 border border-yellow-500/50 rounded-lg shadow-2xl shadow-yellow-500/20 p-8 w-full max-w-md m-4">
        <h2 className="text-2xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">
          Set API Keys
        </h2>
        <p className="text-gray-400 text-center mb-6">
          Please provide your free API keys to access real-time data. These are stored only in your browser.
        </p>
        <div className="space-y-4">
          <div>
            <label htmlFor="alphaVantage" className="block text-sm font-medium text-yellow-400 mb-1">
              Alpha Vantage API Key (Stocks & News)
            </label>
            <input
              type="password"
              id="alphaVantage"
              name="alphaVantage"
              value={localKeys.alphaVantage}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              placeholder="Enter your Alpha Vantage key"
            />
             <a href="https://www.alphavantage.co/support/#api-key" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-yellow-400 mt-1 block">Get a free key here</a>
          </div>
          <div>
            <label htmlFor="coinGecko" className="block text-sm font-medium text-yellow-400 mb-1">
              CoinGecko API Key (Crypto)
            </label>
            <input
              type="password"
              id="coinGecko"
              name="coinGecko"
              value={localKeys.coinGecko}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              placeholder="Optional, but recommended"
            />
            <p className="text-xs text-gray-500 mt-1">Most public endpoints work without a key, but a free key from their 'API' tab is recommended for better stability.</p>
          </div>
        </div>
        <div className="mt-8">
          <button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-yellow-500 to-yellow-700 text-black font-bold py-2 px-4 rounded-lg hover:shadow-lg hover:shadow-yellow-500/40 transition-shadow duration-300"
          >
            Save and Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiKeysModal;
