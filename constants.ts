
import type { Criterion } from './types';

export const CRITERIA_DEFINITIONS: Criterion[] = [
  // I. Earnings and Financial Growth
  {
    id: '1',
    name: 'Historical EPS Growth',
    description: 'EPS increased by ≥25% annually over 3 years.',
    category: 'I. Earnings and Financial Growth',
  },
  {
    id: '2',
    name: 'Forward Earnings Projection',
    description: 'Analyst estimates predict EPS growth of ≥25% for the next year.',
    category: 'I. Earnings and Financial Growth',
  },
  {
    id: '3',
    name: 'Annual Cash Flow Growth',
    description: 'Annual cash flow has grown by at least 20%.',
    category: 'I. Earnings and Financial Growth',
  },
  {
    id: '4',
    name: 'Cash Flow vs. EPS Growth',
    description: 'Cash flow growth exceeds EPS growth by 20 percentage points.',
    category: 'I. Earnings and Financial Growth',
  },
  {
    id: '5',
    name: 'Quarterly EPS Expansion',
    description: 'EPS growth of 25%-500% over 2-3 quarters.',
    category: 'I. Earnings and Financial Growth',
  },
  // II. Revenue and Profitability Metrics
  {
    id: '6',
    name: 'Accelerating Sales',
    description: 'Sales growth percentage increases each quarter over 3 quarters.',
    category: 'II. Revenue and Profitability Metrics',
  },
  {
    id: '7',
    name: 'Recent Sales Surge',
    description: 'Latest quarter sales growth is ≥25%.',
    category: 'II. Revenue and Profitability Metrics',
  },
  {
    id: '8',
    name: 'Return on Equity (ROE)',
    description: 'ROE is ≥17%.',
    category: 'II. Revenue and Profitability Metrics',
  },
  {
    id: '9',
    name: 'Improving Profit Margins',
    description: 'Upward trend in quarterly after-tax margins.',
    category: 'II. Revenue and Profitability Metrics',
  },
  {
    id: '10',
    name: 'Peak Profit Margins',
    description: 'Current margin is near historical peak (within 10% of max).',
    category: 'II. Revenue and Profitability Metrics',
  },
  // III. Industry Leadership and Relative Performance
  {
    id: '11',
    name: 'Industry Leader Status',
    description: 'Stock appears in "New Price Highs" or is a top performer in its industry.',
    category: 'III. Industry Leadership and Relative Performance',
  },
  {
    id: '12',
    name: 'High Industry Ranking',
    description: 'Industry is in the top 20% by earnings growth.',
    category: 'III. Industry Leadership and Relative Performance',
  },
  {
    id: '13',
    name: 'Market Leadership',
    description: 'Ranks #1 in sector by key metrics (earnings, sales, ROE, margins).',
    category: 'III. Industry Leadership and Relative Performance',
  },
  // IV. Valuation and Market Strength Indicators
  {
    id: '14',
    name: 'Valuation Metrics',
    description: 'P/S and EV/Sales ratios are lower than industry averages.',
    category: 'IV. Valuation and Market Strength Indicators',
  },
  {
    id: '15',
    name: 'Relative Price Strength',
    description: 'Stock\'s % price change exceeds S&P 500 over 6 months.',
    category: 'IV. Valuation and Market Strength Indicators',
  },
  {
    id: '16',
    name: 'Relative Strength Rating',
    description: 'RS Rating is 85 or higher (top 15% of stocks by momentum).',
    category: 'IV. Valuation and Market Strength Indicators',
  },
  // V. Liquidity and Institutional Support
  {
    id: '17',
    name: 'Trading Volume',
    description: 'Average daily volume is ≥110,000 shares.',
    category: 'V. Liquidity and Institutional Support',
  },
  {
    id: '18',
    name: 'Institutional Sponsorship',
    description: 'Increasing institutional ownership over recent quarters.',
    category: 'V. Liquidity and Institutional Support',
  },
  // VI. Technical Analysis and Risk Management
  {
    id: '19',
    name: 'Chart Patterns and Buy Points',
    description: 'Favorable chart patterns (e.g., price > 50-day MA, breakout).',
    category: 'VI. Technical Analysis and Risk Management',
  },
  {
    id: '20',
    name: 'Position Management',
    description: 'Qualitative assessment of risk management strategy.',
    category: 'VI. Technical Analysis and Risk Management',
  },
  {
    id: '21',
    name: 'Profit-Taking Strategy',
    description: 'Qualitative assessment of when to take profits.',
    category: 'VI. Technical Analysis and Risk Management',
  },
];

export const GUIDELINES = {
  '20': {
    title: 'Position Management Guidelines',
    guidelines: [
      'Establish a maximum position size (e.g., 5-10% of portfolio)',
      'Cut losses at 7-8% below purchase price',
      'Add to position only when stock is showing strength',
      'Avoid averaging down on losing positions',
      'Consider scaling in rather than taking full position at once',
    ],
  },
  '21': {
    title: 'Profit-Taking Strategy Guidelines',
    guidelines: [
      'Take at least partial profits when a stock is up 20-25%',
      'Consider selling if stock shows distribution days (high-volume selling)',
      'Take profits if fundamentals start deteriorating',
      'Lock in gains after an extended price run (e.g., 3-6 months)',
      'Set trailing stops to protect profits while allowing for continued upside',
    ],
  },
};
