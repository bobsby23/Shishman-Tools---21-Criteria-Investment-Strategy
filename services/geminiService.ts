import { GoogleGenAI } from "@google/genai";
import type { EvaluationResults } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const evaluateStock = async (ticker: string): Promise<EvaluationResults> => {
  const prompt = `
    You are an expert financial analyst AI. Your task is to evaluate the stock with ticker "${ticker.toUpperCase()}" against the Shishman 21 Criteria Investment Strategy using real, up-to-date financial data.

    Use your access to real-time financial data via Google Search to perform the analysis.

    First, carefully follow the logic for each of the 19 quantitative criteria below. For each, determine if it 'passes' (true) or 'fails' (false).
    For criteria 20 and 21, you MUST return the string "Manual Review Needed".

    Second, after evaluating all criteria, calculate the 'overall_score' by counting the number of passed criteria (true values) out of a total of 19. The percentage should be (passed / 19) * 100.

    Third, add the following fields to your JSON response:
    - "summary": A concise, 2-3 sentence narrative paragraph summarizing the stock's overall profile based on the 21 criteria. Explain if it looks like a strong or weak candidate for a growth investor.
    - "strengths": An array of 3-4 strings, each describing a key strength found in the analysis.
    - "weaknesses": An array of 3-4 strings, each describing a key weakness or area of concern from the analysis.

    Your final output MUST be ONLY a single, raw JSON object that can be parsed by Javascript's JSON.parse().
    Do NOT include markdown (e.g. \`\`\`json), explanations, or any text outside of the JSON object.

    **Evaluation Criteria & Logic:**
    - **1. Historical EPS Growth:** Passes if EPS increased by >=25% annually over the last 3 years.
    - **2. Forward Earnings Projection:** Passes if analyst estimates predict EPS growth of >=25% for the next fiscal year.
    - **3. Annual Cash Flow Growth:** Passes if annual cash flow from operations has grown by at least 20% in the most recent year.
    - **4. Cash Flow vs. EPS Growth:** Passes if cash flow growth exceeds EPS growth by at least 20 percentage points in the most recent year.
    - **5. Quarterly EPS Expansion:** Passes if quarterly EPS has grown by 25%-500% over any of the last 2-3 quarters (year-over-year).
    - **6. Accelerating Sales:** Passes if quarterly sales growth percentage (year-over-year) increases each quarter over the last 3 consecutive quarters.
    - **7. Recent Sales Surge:** Passes if the latest quarter's sales growth (year-over-year) is >=25%.
    - **8. Return on Equity (ROE):** Passes if ROE is >=17%.
    - **9. Improving Profit Margins:** Passes if quarterly after-tax profit margins show an upward trend for the last 3 quarters.
    - **10. Peak Profit Margins:** Passes if the current profit margin is within 10% of its 5-year historical peak (e.g., at least 90% of the peak).
    - **11. Industry Leader Status:** Passes if the stock is trading within 5% of its 52-week high.
    - **12. High Industry Ranking:** Passes if the stock's industry group is in the top 20% (80th percentile or higher) of all industry groups based on performance.
    - **13. Market Leadership:** Passes if the stock ranks #1 or #2 in its sector for at least 3 of these 4 metrics: annual earnings growth, annual sales growth, ROE, and profit margins.
    - **14. Valuation Metrics:** Passes if at least one of its Price-to-Sales (P/S) or Enterprise Value-to-Sales (EV/Sales) ratios are lower than its industry averages.
    - **15. Relative Price Strength:** Passes if the stock's price performance has exceeded the S&P 500's performance over the last 6 months.
    - **16. Relative Strength Rating:** Passes if the stock's price momentum places it in the top 15% of the market (equivalent to an IBD RS Rating of 85 or higher).
    - **17. Trading Volume:** Passes if the 50-day average daily trading volume is >=110,000 shares.
    - **18. Institutional Sponsorship:** Passes if the number of institutional owners has increased in the most recent quarter.
    - **19. Chart Patterns and Buy Points:** Passes if the current stock price is above its 50-day moving average.
    - **20. Position Management:** Result MUST be "Manual Review Needed".
    - **21. Profit-Taking Strategy:** Result MUST be "Manual Review Needed".
  `;
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      tools: [{googleSearch: {}}],
      temperature: 0.2,
    },
  });

  const text = response.text;
  
  try {
    // The model might wrap the JSON in markdown or other text.
    // This regex extracts the main JSON object from the response string.
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No JSON object found in the response text.");
    }

    const jsonString = jsonMatch[0];
    const result = JSON.parse(jsonString);

    // Basic validation to ensure the structure is correct
    if (!result.overall_score || typeof result['1'] === 'undefined' || !result.summary || !result.strengths || !result.weaknesses) {
      throw new Error("Response JSON is missing required fields.");
    }

    return result as EvaluationResults;
  } catch (e) {
    console.error("Failed to parse Gemini response:", text, e);
    throw new Error("Invalid response from analysis service. The AI may have failed to generate a valid analysis for this ticker.");
  }
};