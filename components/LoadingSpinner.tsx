
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-gray-800/50 rounded-lg border border-gray-700">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-cyan-400"></div>
      <p className="mt-4 text-lg text-white font-semibold">Analyzing Stock...</p>
      <p className="text-gray-400">This may take a moment.</p>
    </div>
  );
};
