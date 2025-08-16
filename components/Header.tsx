
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center">
        <i className="fas fa-chart-line text-3xl text-cyan-400 mr-4"></i>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-wider">
            Shishman Tools
          </h1>
          <p className="text-sm text-gray-400">21 Criteria Investment Strategy</p>
        </div>
      </div>
    </header>
  );
};
