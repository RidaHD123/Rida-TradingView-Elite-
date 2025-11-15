import { STOCK_SYMBOLS, CRYPTO_IDS, COMMODITY_SYMBOLS, FOREX_PAIRS } from '../constants';
import type { StockData, StockTimeSeriesData, CryptoData, CryptoOHLCData, CommodityData, ForexData, NewsArticle, ApiKeys } from '../types';

const MOCK_STOCK_DATA: StockData[] = STOCK_SYMBOLS.map(symbol => ({
  symbol,
  price: (Math.random() * 500 + 50).toFixed(2),
  change: (Math.random() * 20 - 10).toFixed(2),
  changePercent: `${(Math.random() * 4 - 2).toFixed(2)}%`,
  volume: (Math.random() * 10000000).toFixed(0),
}));

const MOCK_CRYPTO_DATA: CryptoData[] = CRYPTO_IDS.map(id => ({
  id,
  symbol: id.substring(0, 3).toUpperCase(),
  name: id.charAt(0).toUpperCase() + id.slice(1),
  image: `https://picsum.photos/seed/${id}/32`,
  current_price: parseFloat((Math.random() * 60000 + 1000).toFixed(2)),
  market_cap: parseFloat((Math.random() * 1e12).toFixed(0)),
  price_change_percentage_24h: parseFloat((Math.random() * 20 - 10).toFixed(2)),
  total_volume: parseFloat((Math.random() * 1e11).toFixed(0)),
}));

// --- Stock Functions ---

export const fetchStockQuotes = async (apiKey: string): Promise<StockData[]> => {
  try {
    const responses = await Promise.all(
      STOCK_SYMBOLS.map(symbol =>
        fetch(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`)
          .then(res => res.json())
      )
    );

    const data = responses.map(res => {
      const quote = res['Global Quote'];
      if (!quote || Object.keys(quote).length === 0) {
        console.warn(`No quote data for symbol in response:`, res);
        return null;
      };
      return {
        symbol: quote['01. symbol'],
        price: parseFloat(quote['05. price']).toFixed(2),
        change: parseFloat(quote['09. change']).toFixed(2),
        changePercent: quote['10. change percent'],
        volume: quote['06. volume'],
      };
    }).filter(Boolean) as StockData[];
    
    if (data.length === 0 && responses.some(r => r.Note || r.Information)) {
        console.warn("Alpha Vantage API limit likely reached. Falling back to mock data.", responses);
        return MOCK_STOCK_DATA;
    }

    return data.length > 0 ? data : MOCK_STOCK_DATA;
  } catch (error) {
    console.error("Error fetching stock quotes:", error);
    return MOCK_STOCK_DATA;
  }
};

export const fetchStockTimeSeries = async (symbol: string, apiKey: string): Promise<StockTimeSeriesData[]> => {
    try {
        const response = await fetch(`https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=5min&apikey=${apiKey}`);
        const data = await response.json();
        const timeSeries = data['Time Series (5min)'];
        if (!timeSeries) {
            console.warn(`No time series data for ${symbol}:`, data);
            return [];
        }

        return Object.entries(timeSeries).map(([date, values]: [string, any]) => ({
            date,
            open: values['1. open'],
            high: values['2. high'],
            low: values['3. low'],
            close: values['4. close'],
        })).reverse();
    } catch (error) {
        console.error(`Error fetching time series for ${symbol}:`, error);
        return [];
    }
}

// --- Crypto Functions ---

const generateMockCryptoOHLC = (): CryptoOHLCData[] => {
    const data: CryptoOHLCData[] = [];
    let price = Math.random() * 50000 + 1000;
    const now = new Date();

    for (let i = 90; i >= 0; i--) {
        const timestamp = new Date(now);
        timestamp.setDate(now.getDate() - i);
        
        const open = price * (1 + (Math.random() - 0.5) / 50);
        const close = open * (1 + (Math.random() - 0.48) / 20);
        const high = Math.max(open, close) * (1 + Math.random() / 50);
        const low = Math.min(open, close) * (1 - Math.random() / 50);

        price = close;

        data.push({ timestamp: timestamp.getTime(), open, high, low, close });
    }
    return data;
}


export const fetchCryptoData = async (): Promise<CryptoData[]> => {
    try {
        const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${CRYPTO_IDS.join(',')}&order=market_cap_desc&per_page=100&page=1&sparkline=false`);
        if (!response.ok) {
            throw new Error(`Failed to fetch crypto data: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        return Array.isArray(data) && data.length > 0 ? data : MOCK_CRYPTO_DATA;
    } catch (error) {
        console.error("Error fetching crypto data:", error);
        return MOCK_CRYPTO_DATA;
    }
}

export const fetchCryptoOHLC = async (id: string): Promise<CryptoOHLCData[]> => {
    try {
        const response = await fetch(`https://api.coingecko.com/api/v3/coins/${id}/ohlc?vs_currency=usd&days=90`);
        if (!response.ok) {
            throw new Error(`Failed to fetch crypto OHLC for ${id}: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        if (!data || !Array.isArray(data) || data.length === 0) {
            console.warn(`No OHLC data for ${id}, using mock data.`);
            return generateMockCryptoOHLC();
        }
        // Data is [timestamp, open, high, low, close]
        return data.map((d: [number, number, number, number, number]) => ({
            timestamp: d[0],
            open: d[1],
            high: d[2],
            low: d[3],
            close: d[4],
        }));
    } catch (error) {
        console.error(`Error fetching crypto OHLC for ${id}:`, error);
        return generateMockCryptoOHLC();
    }
};


// --- Mock Functions for Commodities and Forex ---

export const fetchCommoditiesData = async (): Promise<CommodityData[]> => {
    // In a real app, you would use an API like commodities-api.com
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
    return [
      { symbol: 'XAU', name: 'Gold', price: 2350.55, unit: 'per ounce' },
      { symbol: 'XAG', name: 'Silver', price: 29.75, unit: 'per ounce' },
      { symbol: 'BRENT', name: 'Brent Crude Oil', price: 82.60, unit: 'per barrel' },
      { symbol: 'PALL', name: 'Palladium', price: 980.00, unit: 'per ounce' },
    ];
};

export const fetchForexData = async (): Promise<ForexData[]> => {
    // In a real app, you would use an API like exchangeratesapi.io
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
    return FOREX_PAIRS.map(pair => ({
      ...pair,
      rate: parseFloat((Math.random() * 2 + 0.5).toFixed(4)),
    }));
};

// --- News Function ---
export const fetchNews = async (apiKey: string): Promise<NewsArticle[]> => {
    try {
        const response = await fetch(`https://www.alphavantage.co/query?function=NEWS_SENTIMENT&tickers=AAPL,MSFT&apikey=${apiKey}`);
        const data = await response.json();

        if (data['Error Message'] || data['Information'] || data['Note']) {
            throw new Error(data['Error Message'] || data['Information'] || data['Note']);
        }

        if (!data.feed || !Array.isArray(data.feed) || data.feed.length === 0) {
            throw new Error("No news feed data received from API.");
        }
        return data.feed.slice(0, 10).map((article: any) => ({
            title: article.title,
            url: article.url,
            summary: article.summary,
            banner_image: article.banner_image,
            source: article.source,
            time_published: article.time_published,
        }));
    } catch (error) {
        console.error("Error fetching news data:", error);
        // Fallback to mock news
        return Array.from({ length: 5 }).map((_, i) => ({
            title: `Mock News Title ${i + 1}: Market on the Move`,
            url: "#",
            summary: "This is a mock summary for a news article about recent market trends and analysis. Key stocks showed significant movement today.",
            banner_image: `https://picsum.photos/seed/news${i}/400/200`,
            source: "Mock News Inc.",
            time_published: new Date().toISOString(),
        }));
    }
};