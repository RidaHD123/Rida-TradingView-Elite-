import React, { useState, useEffect } from 'react';
import { fetchNews } from '../services/financialService';
import { summarizeNewsArticle } from '../services/geminiService';
import { useApiKeysContext } from '../contexts/ApiKeysContext';
import { NewsArticle } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

interface ArticleWithSummary extends NewsArticle {
    aiSummary?: string;
    isSummarizing?: boolean;
}

const NewsFusion: React.FC = () => {
    const [articles, setArticles] = useState<ArticleWithSummary[]>([]);
    const [loading, setLoading] = useState(true);
    const { keys } = useApiKeysContext();

    useEffect(() => {
        const getNews = async () => {
            setLoading(true);
            const newsData = await fetchNews(keys.alphaVantage);
            setArticles(newsData);
            setLoading(false);
        };
        getNews();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [keys.alphaVantage]);

    const handleSummarize = async (index: number) => {
        setArticles(prev => prev.map((a, i) => i === index ? { ...a, isSummarizing: true } : a));
        const articleToSummarize = articles[index];
        const summary = await summarizeNewsArticle(articleToSummarize);
        setArticles(prev => prev.map((a, i) => i === index ? { ...a, aiSummary: summary, isSummarizing: false } : a));
    };

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">News Fusion</h1>
            <p className="text-gray-400 mb-8 max-w-2xl">
                The latest financial headlines, summarized by Rida AI for quick insights.
            </p>
            {loading ? <LoadingSpinner /> : (
                <div className="space-y-8">
                    {articles.map((article, index) => (
                        <div key={index} className="bg-gray-900/50 p-6 rounded-lg border border-yellow-500/20 flex flex-col md:flex-row gap-6">
                            {article.banner_image && <img src={article.banner_image} alt={article.title} className="w-full md:w-1/3 h-48 object-cover rounded-md"/>}
                            <div className="flex-1">
                                <span className="text-sm text-yellow-400">{article.source} - {new Date(article.time_published).toLocaleString()}</span>
                                <h2 className="text-2xl font-bold mt-1 mb-2">
                                    <a href={article.url} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">{article.title}</a>
                                </h2>
                                <p className="text-gray-400 mb-4">{article.summary}</p>
                                
                                {!article.aiSummary && !article.isSummarizing && (
                                    <button onClick={() => handleSummarize(index)} className="text-sm bg-gray-700 hover:bg-gray-600 text-yellow-300 font-semibold py-1 px-3 rounded-lg">
                                        Summarize with AI
                                    </button>
                                )}

                                {article.isSummarizing && <div className="text-sm text-gray-400">Generating summary...</div>}
                                
                                {article.aiSummary && (
                                    <div className="mt-4 border-t border-yellow-500/20 pt-4">
                                        <h4 className="font-bold text-yellow-400">AI Summary:</h4>
                                        <p className="text-gray-300 whitespace-pre-wrap">{article.aiSummary}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default NewsFusion;
