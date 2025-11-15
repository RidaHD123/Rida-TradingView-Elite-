export interface StockData {
  symbol: string;
  price: string;
  change: string;
  changePercent: string;
  volume: string;
}

export interface StockTimeSeriesData {
  date: string;
  open: string;
  high: string;
  low: string;
  close: string;
}

export interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  price_change_percentage_24h: number;
  total_volume: number;
}

export interface CryptoOHLCData {
    timestamp: number;
    open: number;
    high: number;
    low: number;
    close: number;
}

export interface CommodityData {
    symbol: string;
    name: string;
    price: number;
    unit: string;
}

export interface ForexData {
    from: string;
    to: string;
    rate: number;
}

export interface NewsArticle {
  title: string;
  url: string;
  summary: string;
  banner_image: string;
  source: string;
  time_published: string;
}

export interface ApiKeys {
  alphaVantage: string;
  coinGecko: string; // Note: CoinGecko doesn't strictly require a key for many endpoints, but we include it for structure.
  // Add other keys here like commoditiesApi etc.
}

export interface PortfolioAsset {
  id: string; // e.g., 'MSFT' or 'bitcoin'
  type: 'stock' | 'crypto';
  name: string;
  symbol: string;
  amount: number;
  currentPrice?: number;
  image?: string;
}