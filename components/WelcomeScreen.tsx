
import React from 'react';

export const WelcomeScreen: React.FC = () => {
  return (
    <div className="text-center p-8 bg-gray-800/50 rounded-lg border border-gray-700">
      <div className="mb-4">
        <i className="fas fa-search-dollar text-5xl text-cyan-400"></i>
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Welcome to the 21 Criteria Evaluator</h2>
      <p className="text-gray-400 max-w-2xl mx-auto">
        This tool analyzes growth stocks using the Shishman investing strategy. Enter a stock ticker above to begin your analysis and see how it scores against 21 rigorous criteria.
      </p>
    </div>
  );
};
