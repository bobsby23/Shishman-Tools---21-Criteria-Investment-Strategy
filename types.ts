
export interface OverallScore {
  passed: number;
  total: number;
  percentage: number;
}

export type CriterionResult = boolean | 'Manual Review Needed';

export interface EvaluationResults {
  '1': boolean;
  '2': boolean;
  '3': boolean;
  '4': boolean;
  '5': boolean;
  '6': boolean;
  '7': boolean;
  '8': boolean;
  '9': boolean;
  '10': boolean;
  '11': boolean;
  '12': boolean;
  '13': boolean;
  '14': boolean;
  '15': boolean;
  '16': boolean;
  '17': boolean;
  '18': boolean;
  '19': boolean;
  '20': 'Manual Review Needed';
  '21': 'Manual Review Needed';
  overall_score: OverallScore;
  summary: string;
  strengths: string[];
  weaknesses: string[];
}

export interface Criterion {
  id: string;
  name: string;
  description: string;
  category: string;
}