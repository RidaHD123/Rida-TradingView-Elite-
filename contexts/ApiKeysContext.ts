import React from 'react';
import { ApiKeys } from '../types';

interface ApiKeysContextType {
  keys: ApiKeys;
  setKeys: (keys: ApiKeys) => void;
  keysLoaded: boolean;
}

export const ApiKeysContext = React.createContext<ApiKeysContextType>({
  keys: { alphaVantage: '', coinGecko: '' },
  setKeys: () => {},
  keysLoaded: false,
});

export const ApiKeysProvider = ApiKeysContext.Provider;
export const useApiKeysContext = () => React.useContext(ApiKeysContext);
