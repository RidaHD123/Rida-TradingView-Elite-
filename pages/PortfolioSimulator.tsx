import React, { useState, useEffect, useMemo } from 'react';
import { usePortfolio } from '../hooks/usePortfolio';
import { fetchStockQuotes, fetchCryptoData } from '../services/financialService';
import { useApiKeysContext } from '../contexts/ApiKeysContext';
import { StockData, CryptoData } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

const PortfolioSimulator: React.FC = () => {
    const { portfolio, addAsset, removeAsset, isLoaded } = usePortfolio();
    const { keys } = useApiKeysContext();

    const [allStocks, setAllStocks] = useState<StockData[]>([]);
    const [allCryptos, setAllCryptos] = useState<CryptoData[]>([]);
    const [loadingPrices, setLoadingPrices] = useState(true);

    const [assetToAdd, setAssetToAdd] = useState('');
    const [amountToAdd, setAmountToAdd] = useState('1');

    useEffect(() => {
        const fetchPrices = async () => {
            setLoadingPrices(true);
            const [stockData, cryptoData] = await Promise.all([
                fetchStockQuotes(keys.alphaVantage),
                fetchCryptoData(),
            ]);
            setAllStocks(stockData);
            setAllCryptos(cryptoData);
            setLoadingPrices(false);
        };
        if (keys.alphaVantage) {
          fetchPrices();
        }
    }, [keys.alphaVantage]);
    
    const availableAssets = useMemo(() => [
        ...allStocks.map(s => ({ id: s.symbol, type: 'stock', name: s.symbol, symbol: s.symbol }) as const),
        ...allCryptos.map(c => ({ id: c.id, type: 'crypto', name: c.name, symbol: c.symbol.toUpperCase(), image: c.image }) as const),
    ], [allStocks, allCryptos]);

    const portfolioWithData = useMemo(() => {
        return portfolio.map(asset => {
            let currentPrice = 0;
            if (asset.type === 'stock') {
                const stock = allStocks.find(s => s.symbol === asset.id);
                currentPrice = stock ? parseFloat(stock.price) : 0;
            } else if (asset.type === 'crypto') {
                const crypto = allCryptos.find(c => c.id === asset.id);
                currentPrice = crypto ? crypto.current_price : 0;
            }
            return { ...asset, currentPrice, value: currentPrice * asset.amount };
        }).sort((a, b) => b.value - a.value);
    }, [portfolio, allStocks, allCryptos]);

    const totalPortfolioValue = useMemo(() => {
        return portfolioWithData.reduce((acc, asset) => acc + (asset.value || 0), 0);
    }, [portfolioWithData]);

    const handleAddAsset = () => {
        const assetInfo = availableAssets.find(a => a.id === assetToAdd);
        const amount = parseFloat(amountToAdd);
        if (assetInfo && amount > 0) {
            addAsset(assetInfo, amount);
            setAssetToAdd('');
            setAmountToAdd('1');
        } else {
            alert("Please select a valid asset and enter a positive amount.");
        }
    };
    
    if (!isLoaded) {
        return <LoadingSpinner />;
    }

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">Portfolio Simulator</h1>
            <p className="text-gray-400 mb-6">Build and track a virtual portfolio in real-time.</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Add Asset Form */}
                <div className="lg:col-span-1 bg-gray-900/50 p-6 rounded-lg border border-yellow-500/20 h-fit shadow-lg">
                    <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Add Asset</h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="asset" className="block text-sm font-medium text-yellow-400 mb-1">Asset</label>
                            <select id="asset" value={assetToAdd} onChange={e => setAssetToAdd(e.target.value)} className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500">
                                <option value="">Select Asset...</option>
                                {availableAssets.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="amount" className="block text-sm font-medium text-yellow-400 mb-1">Amount</label>
                            <input type="number" id="amount" value={amountToAdd} onChange={e => setAmountToAdd(e.target.value)} min="0.000001" step="any" className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500" />
                        </div>
                        <button onClick={handleAddAsset} disabled={loadingPrices} className="w-full bg-gradient-to-r from-yellow-500 to-yellow-700 text-black font-bold py-2 px-4 rounded-lg hover:shadow-lg hover:shadow-yellow-500/40 transition-shadow duration-300 disabled:opacity-50">
                            Add to Portfolio
                        </button>
                    </div>
                </div>

                {/* Portfolio Display */}
                <div className="lg:col-span-2 bg-gray-900/50 p-6 rounded-lg border border-yellow-500/20 shadow-lg">
                    <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
                        <h2 className="text-2xl font-semibold text-yellow-400">Your Portfolio</h2>
                        <div className="text-right">
                            <p className="text-gray-400">Total Value</p>
                            <p className="text-3xl font-bold text-white">${totalPortfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        </div>
                    </div>
                    {loadingPrices ? <LoadingSpinner /> : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-700">
                                        <th className="p-2">Asset</th>
                                        <th className="p-2">Amount</th>
                                        <th className="p-2">Price</th>
                                        <th className="p-2">Value</th>
                                        <th className="p-2"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {portfolioWithData.map(asset => (
                                        <tr key={asset.id} className="border-b border-gray-800 hover:bg-yellow-500/10">
                                            <td className="p-2 font-bold flex items-center">{asset.image && <img src={asset.image} alt={asset.name} className="w-6 h-6 mr-2 rounded-full"/>}{asset.name}</td>
                                            <td className="p-2">{asset.amount.toLocaleString()}</td>
                                            <td className="p-2">${asset.currentPrice?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                            <td className="p-2">${asset.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                            <td className="p-2 text-right">
                                                <button onClick={() => removeAsset(asset.id)} className="text-red-500 hover:text-red-400 font-semibold">Remove</button>
                                            </td>
                                        </tr>
                                    ))}
                                    {portfolioWithData.length === 0 && (
                                        <tr><td colSpan={5} className="text-center p-8 text-gray-500">Your portfolio is empty. Add an asset to get started.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PortfolioSimulator;
