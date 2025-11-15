import { useState, useEffect, useCallback } from 'react';
import { PortfolioAsset } from '../types';

const PORTFOLIO_STORAGE_KEY = 'rida-trading-elite-portfolio';

export const usePortfolio = () => {
    const [portfolio, setPortfolio] = useState<PortfolioAsset[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        try {
            const storedPortfolio = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
            if (storedPortfolio) {
                setPortfolio(JSON.parse(storedPortfolio));
            }
        } catch (error) {
            console.error('Failed to parse portfolio from localStorage', error);
            localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
        } finally {
            setIsLoaded(true);
        }
    }, []);

    const savePortfolio = useCallback((updatedPortfolio: PortfolioAsset[]) => {
        try {
            localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(updatedPortfolio));
            setPortfolio(updatedPortfolio);
        } catch (error) {
            console.error('Failed to save portfolio to localStorage', error);
        }
    }, []);

    const addAsset = (asset: Omit<PortfolioAsset, 'amount'>, amount: number) => {
        const existingAsset = portfolio.find(a => a.id === asset.id);
        if (existingAsset) {
            const updatedPortfolio = portfolio.map(a => 
                a.id === asset.id ? { ...a, amount: a.amount + amount } : a
            );
            savePortfolio(updatedPortfolio);
        } else {
            const newAsset: PortfolioAsset = { ...asset, amount };
            savePortfolio([...portfolio, newAsset]);
        }
    };

    const removeAsset = (assetId: string) => {
        const updatedPortfolio = portfolio.filter(a => a.id !== assetId);
        savePortfolio(updatedPortfolio);
    };

    const updateAssetAmount = (assetId: string, newAmount: number) => {
        if (newAmount <= 0) {
            removeAsset(assetId);
        } else {
            const updatedPortfolio = portfolio.map(a => 
                a.id === assetId ? { ...a, amount: newAmount } : a
            );
            savePortfolio(updatedPortfolio);
        }
    };

    return { portfolio, addAsset, removeAsset, updateAssetAmount, isLoaded };
};
