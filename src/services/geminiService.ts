import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface StartupEvaluation {
  marketDemand: {
    analysis: string;
    score: number; // 0-10
  };
  competition: {
    analysis: string;
    score: number; // 0-10
  };
  revenueModel: {
    analysis: string;
    score: number; // 0-10
  };
  risks: {
    analysis: string;
    score: number; // 0-10
  };
  suggestions: string[];
  finalScore: number; // 0-10
}

const SYSTEM_INSTRUCTIONS = `You are an elite Startup Advisor and Venture Capitalist with decades of experience in Silicon Valley.
Your goal is to provide a rigorous, objective evaluation of startup ideas.

Evaluation Criteria:
1. Market Demand: Is there a real problem? How big is the addressable market?
2. Competition: Who are the incumbents? What is the unique value proposition (UVP)?
3. Revenue Model: How will it make money? Is the unit economics sustainable?
4. Risks: What are the primary failure modes (execution, regulatory, market fit)?
5. Suggestions: Concrete, actionable advice to improve the venture's chances.

For every evaluation, you must provide a scores (0-10) for each category and a final aggregate score.
Be direct, sometimes critical, but always constructive.`;

export const evaluateIdea = async (
  idea: string,
  details?: string
): Promise<StartupEvaluation> => {
  const prompt = `Startup Idea: ${idea}\nAdditional Details: ${details || 'None'}\n\nPlease evaluate this startup idea strictly and provide feedback in JSON format according to the schema.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTIONS,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          marketDemand: {
            type: Type.OBJECT,
            properties: {
              analysis: { type: Type.STRING },
              score: { type: Type.INTEGER }
            },
            required: ["analysis", "score"]
          },
          competition: {
            type: Type.OBJECT,
            properties: {
              analysis: { type: Type.STRING },
              score: { type: Type.INTEGER }
            },
            required: ["analysis", "score"]
          },
          revenueModel: {
            type: Type.OBJECT,
            properties: {
              analysis: { type: Type.STRING },
              score: { type: Type.INTEGER }
            },
            required: ["analysis", "score"]
          },
          risks: {
            type: Type.OBJECT,
            properties: {
              analysis: { type: Type.STRING },
              score: { type: Type.INTEGER }
            },
            required: ["analysis", "score"]
          },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          finalScore: { type: Type.INTEGER }
        },
        required: ["marketDemand", "competition", "revenueModel", "risks", "suggestions", "finalScore"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
};
