import React from 'react';

interface AnalysisSummaryProps {
  summary: string;
  strengths: string[];
  weaknesses: string[];
}

export const AnalysisSummary: React.FC<AnalysisSummaryProps> = ({ summary, strengths, weaknesses }) => {
  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl p-6">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
        <i className="fas fa-microchip text-cyan-400"></i>
        AI Analysis Summary
      </h3>
      <p className="text-gray-300 mb-6">{summary}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div>
          <h4 className="text-lg font-semibold text-green-400 mb-3 flex items-center gap-2">
             <i className="fas fa-thumbs-up"></i>
            Key Strengths
          </h4>
          <ul className="space-y-2">
            {strengths.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <i className="fas fa-check-circle text-green-400 mt-1"></i>
                <span className="text-gray-300">{point}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Weaknesses */}
        <div>
          <h4 className="text-lg font-semibold text-red-400 mb-3 flex items-center gap-2">
            <i className="fas fa-thumbs-down"></i>
            Key Weaknesses
          </h4>
          <ul className="space-y-2">
            {weaknesses.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <i className="fas fa-times-circle text-red-400 mt-1"></i>
                <span className="text-gray-300">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};