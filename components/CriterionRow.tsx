
import React from 'react';
import type { Criterion } from '../types';

interface CriterionRowProps {
  criterion: Criterion;
  result: boolean;
}

export const CriterionRow: React.FC<CriterionRowProps> = ({ criterion, result }) => {
  const statusColor = result ? 'text-green-400' : 'text-red-400';
  const icon = result ? 'fa-check-circle' : 'fa-times-circle';

  return (
    <div className="p-4 flex items-start gap-4 hover:bg-gray-700/40 transition-colors duration-200">
      <div className={`w-8 text-center pt-1 ${statusColor}`}>
        <i className={`fas ${icon} text-2xl`}></i>
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-white">{criterion.name}</h4>
        <p className="text-sm text-gray-400">{criterion.description}</p>
      </div>
      <div className="hidden sm:block">
        <span className={`px-3 py-1 text-sm font-bold rounded-full ${result ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
          {result ? 'PASS' : 'FAIL'}
        </span>
      </div>
    </div>
  );
};
