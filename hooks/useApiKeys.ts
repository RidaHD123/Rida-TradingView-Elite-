import { useState, useEffect } from 'react';
import { ApiKeys } from '../types';

export const useApiKeys = () => {
  const [keys, setKeysState] = useState<ApiKeys>({ alphaVantage: '', coinGecko: '' });
  const [keysLoaded, setKeysLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedKeys = localStorage.getItem('rida-trading-elite-apikeys');
      if (storedKeys) {
        setKeysState(JSON.parse(storedKeys));
      }
    } catch (error) {
      console.error('Failed to parse API keys from localStorage', error);
      localStorage.removeItem('rida-trading-elite-apikeys');
    } finally {
      setKeysLoaded(true);
    }
  }, []);

  const setKeys = (newKeys: ApiKeys) => {
    try {
      localStorage.setItem('rida-trading-elite-apikeys', JSON.stringify(newKeys));
      setKeysState(newKeys);
    } catch (error) {
      console.error('Failed to save API keys to localStorage', error);
    }
  };

  return { keys, setKeys, keysLoaded };
};
