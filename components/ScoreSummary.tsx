import React from 'react';
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';
import type { OverallScore } from '../types';

interface ScoreSummaryProps {
  score: OverallScore;
  ticker: string;
  cacheTimestamp: number | null;
}

export const ScoreSummary: React.FC<ScoreSummaryProps> = ({ score, ticker, cacheTimestamp }) => {
  const data = [{ name: 'Score', value: score.percentage, fill: '#22d3ee' }];
  const percentageColor = score.percentage >= 70 ? 'text-green-400' : score.percentage >= 40 ? 'text-yellow-400' : 'text-red-400';

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-2xl flex flex-col md:flex-row items-center gap-6">
      <div className="w-40 h-40 relative">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart 
            innerRadius="80%" 
            outerRadius="100%" 
            data={data} 
            startAngle={90} 
            endAngle={-270}
            barSize={12}
            >
            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              angleAxisId={0}
              tick={false}
            />
            <RadialBar
              background={{ fill: '#374151' }}
              dataKey="value"
              cornerRadius={10}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-bold ${percentageColor}`}>{score.percentage.toFixed(0)}%</span>
          <span className="text-gray-400 text-sm">Score</span>
        </div>
      </div>
      <div className="text-center md:text-left">
        <h2 className="text-3xl font-bold text-white">Evaluation for ${ticker.toUpperCase()}</h2>
        <p className="text-gray-300 text-lg mt-1">
          Passed <span className="font-bold text-cyan-400">{score.passed}</span> out of <span className="font-bold text-cyan-400">{score.total}</span> criteria.
        </p>
        <p className="text-gray-400 mt-2 max-w-lg">
          This score represents the percentage of quantitative criteria met by the stock based on the Shishman growth investing strategy.
        </p>
        {cacheTimestamp && (
          <p className="text-xs text-gray-500 italic mt-3">
            <i className="fas fa-history mr-1"></i>
            Displaying cached data from {new Date(cacheTimestamp).toLocaleString()}.
          </p>
        )}
      </div>
    </div>
  );
};