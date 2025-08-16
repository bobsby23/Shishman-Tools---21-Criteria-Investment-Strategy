import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { TickerInput } from './components/TickerInput';
import { EvaluationResultDisplay } from './components/EvaluationResultDisplay';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LoadingSpinner } from './components/LoadingSpinner';
import type { EvaluationResults } from './types';
import { evaluateStock } from './services/geminiService';

const App: React.FC = () => {
  const [ticker, setTicker] = useState<string>('');
  const [results, setResults] = useState<EvaluationResults | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [cacheTimestamp, setCacheTimestamp] = useState<number | null>(null);

  const handleEvaluate = useCallback(async () => {
    if (!ticker) {
      setError('Please enter a stock ticker.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setResults(null);
    setCacheTimestamp(null);

    const cacheKey = `shishman_cache_${ticker.toUpperCase()}`;
    const cachedDataString = localStorage.getItem(cacheKey);
    const twentyFourHours = 24 * 60 * 60 * 1000;

    if (cachedDataString) {
      try {
        const { results: cachedResults, timestamp } = JSON.parse(cachedDataString);
        if (Date.now() - timestamp < twentyFourHours) {
          console.log(`Serving ${ticker} from cache, timestamp: ${new Date(timestamp).toLocaleString()}`);
          setResults(cachedResults);
          setCacheTimestamp(timestamp);
          setIsLoading(false);
          return;
        }
      } catch (e) {
        console.error("Failed to parse cache", e);
        localStorage.removeItem(cacheKey); // Clear corrupted cache
      }
    }

    try {
      console.log(`Fetching fresh data for ${ticker}`);
      const evaluationData = await evaluateStock(ticker);
      setResults(evaluationData);
      setCacheTimestamp(null); // Fresh data, not from cache
      const cachePayload = {
        results: evaluationData,
        timestamp: Date.now()
      };
      localStorage.setItem(cacheKey, JSON.stringify(cachePayload));
    } catch (err) {
      console.error('Evaluation failed:', err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to evaluate the stock. The ticker might be invalid or the analysis service had an issue. Please try again. (Details: ${errorMessage})`);
    } finally {
      setIsLoading(false);
    }
  }, [ticker]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <TickerInput 
            ticker={ticker} 
            setTicker={setTicker} 
            onEvaluate={handleEvaluate}
            isLoading={isLoading}
          />

          {error && (
            <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <div className="mt-8">
            {isLoading && <LoadingSpinner />}
            {!isLoading && !results && !error && <WelcomeScreen />}
            {!isLoading && results && <EvaluationResultDisplay results={results} ticker={ticker} cacheTimestamp={cacheTimestamp} />}
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>Shishman Tools | Investment analysis for educational purposes only.</p>
      </footer>
    </div>
  );
};

export default App;