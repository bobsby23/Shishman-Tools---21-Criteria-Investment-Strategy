
import React from 'react';

interface TickerInputProps {
  ticker: string;
  setTicker: (ticker: string) => void;
  onEvaluate: () => void;
  isLoading: boolean;
}

export const TickerInput: React.FC<TickerInputProps> = ({ ticker, setTicker, onEvaluate, isLoading }) => {
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onEvaluate();
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-2xl">
      <form onSubmit={handleSubmit}>
        <label htmlFor="ticker-input" className="block text-lg font-medium text-gray-300 mb-2">
          Enter Stock Ticker
        </label>
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            id="ticker-input"
            type="text"
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            placeholder="e.g., AAPL, NVDA, TSLA"
            className="flex-grow w-full px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            disabled={isLoading}
          >
            {isLoading ? 'Analyzing...' : 'Evaluate'}
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </form>
    </div>
  );
};
