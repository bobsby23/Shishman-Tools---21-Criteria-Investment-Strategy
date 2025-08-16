import React from 'react';
import { CRITERIA_DEFINITIONS } from '../constants';
import type { EvaluationResults } from '../types';
import { ScoreSummary } from './ScoreSummary';
import { CriterionRow } from './CriterionRow';
import { GuidelineCard } from './GuidelineCard';
import { AnalysisSummary } from './AnalysisSummary';

interface EvaluationResultDisplayProps {
  results: EvaluationResults;
  ticker: string;
  cacheTimestamp: number | null;
}

const groupCriteria = () => {
    const grouped = new Map<string, typeof CRITERIA_DEFINITIONS>();
    CRITERIA_DEFINITIONS.forEach(criterion => {
        if (!grouped.has(criterion.category)) {
            grouped.set(criterion.category, []);
        }
        grouped.get(criterion.category)!.push(criterion);
    });
    return grouped;
};

export const EvaluationResultDisplay: React.FC<EvaluationResultDisplayProps> = ({ results, ticker, cacheTimestamp }) => {
  const grouped = groupCriteria();

  return (
    <div className="space-y-8 animate-fade-in">
      <ScoreSummary score={results.overall_score} ticker={ticker} cacheTimestamp={cacheTimestamp} />

      <AnalysisSummary 
        summary={results.summary} 
        strengths={results.strengths} 
        weaknesses={results.weaknesses} 
      />

      {Array.from(grouped.entries()).map(([category, criteria]) => (
        <div key={category} className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden">
          <h3 className="text-lg font-bold text-white p-4 bg-gray-700/50 border-b border-gray-700">{category}</h3>
          <div className="divide-y divide-gray-700">
            {criteria.map(criterion => {
              const result = results[criterion.id as keyof EvaluationResults];
              if (criterion.id === '20' || criterion.id === '21') {
                return <GuidelineCard key={criterion.id} criterion={criterion} />;
              }
              return (
                <CriterionRow
                  key={criterion.id}
                  criterion={criterion}
                  result={result as boolean}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};