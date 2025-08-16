
import React from 'react';
import type { Criterion } from '../types';
import { GUIDELINES } from '../constants';

interface GuidelineCardProps {
  criterion: Criterion;
}

export const GuidelineCard: React.FC<GuidelineCardProps> = ({ criterion }) => {
  const guidelineData = GUIDELINES[criterion.id as keyof typeof GUIDELINES];

  if (!guidelineData) return null;

  return (
    <div className="p-4 bg-gray-800 hover:bg-gray-700/40 transition-colors duration-200">
      <div className="flex items-start gap-4">
        <div className="w-8 text-center pt-1 text-blue-400">
          <i className="fas fa-info-circle text-2xl"></i>
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-white">{criterion.name}</h4>
          <p className="text-sm text-gray-400">{criterion.description}</p>
          <div className="mt-3 bg-gray-900/50 p-4 rounded-lg border border-gray-700">
            <h5 className="font-bold text-cyan-400 mb-2">{guidelineData.title}</h5>
            <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
              {guidelineData.guidelines.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hidden sm:block">
          <span className="px-3 py-1 text-sm font-bold rounded-full bg-blue-500/20 text-blue-300">
            MANUAL
          </span>
        </div>
      </div>
    </div>
  );
};
