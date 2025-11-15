import { GoogleGenAI } from "@google/genai";
import { StockTimeSeriesData, NewsArticle } from '../types';

const getAi = () => {
    // In a real application, you should handle the API key more securely.
    // For this environment, we assume process.env.API_KEY is available.
    if (!process.env.API_KEY) {
        console.warn("Gemini API key not found. AI features will be disabled.");
        return null;
    }
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const getTrendPrediction = async (symbol: string, data: StockTimeSeriesData[]): Promise<string> => {
    const ai = getAi();
    if (!ai || data.length === 0) {
        return "AI analysis is currently unavailable. Please ensure your Gemini API key is configured.";
    }

    const recentData = data.slice(-20).map(d => `Date: ${d.date}, Close: ${d.close}`).join('\n');
    const prompt = `
        You are a financial analyst bot named "Rida AI Predictor".
        Analyze the following recent intraday closing prices for the stock ${symbol} and provide a brief, one-paragraph trend prediction.
        Focus on the short-term momentum. Is the trend bullish, bearish, or neutral? Mention key price movements.
        Do not give financial advice. Keep the tone professional but accessible.

        Data:
        ${recentData}

        Prediction:
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error getting trend prediction from Gemini:", error);
        return "Could not retrieve AI analysis at this time.";
    }
};

export const summarizeNewsArticle = async (article: NewsArticle): Promise<string> => {
    const ai = getAi();
    if (!ai) {
        return "AI summarization is unavailable.";
    }

    const prompt = `
        Summarize the following financial news article in 3 concise bullet points.
        Focus on the key takeaways for an investor.

        Title: ${article.title}
        Summary: ${article.summary}
        Source: ${article.source}
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error getting news summary from Gemini:", error);
        return "Could not generate summary.";
    }
};
