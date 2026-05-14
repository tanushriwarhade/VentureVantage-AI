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

const sampleEvaluation: StartupEvaluation = {
  marketDemand: {
    analysis: "The idea targets a clear and growing need in the premium travel market, with strong demand for tailored private jet experiences.",
    score: 8,
  },
  competition: {
    analysis: "The space has established players, but the concept can stand out with stronger differentiation on convenience and cost transparency.",
    score: 7,
  },
  revenueModel: {
    analysis: "A membership or commission-based model works well, especially if bundled with concierge services and dynamic pricing.",
    score: 7,
  },
  risks: {
    analysis: "Regulatory hurdles, capital intensity, and reliance on premium customer retention are the primary risks.",
    score: 6,
  },
  suggestions: [
    "Tighten the customer acquisition strategy with targeted partnerships for high-net-worth travelers.",
    "Clarify the unit economics and how the platform maintains margin against charter operators.",
    "Introduce a pilot program to validate demand and onboard partner aircraft quickly.",
  ],
  finalScore: 7,
};

export const evaluateIdea = async (
  idea: string,
  details?: string
): Promise<StartupEvaluation> => {
  await new Promise((resolve) => setTimeout(resolve, 900));

  return {
    ...sampleEvaluation,
    marketDemand: {
      ...sampleEvaluation.marketDemand,
      analysis: `The idea "${idea}" shows strong market potential with a clear premium audience and use case.`,
    },
    competition: {
      ...sampleEvaluation.competition,
      analysis: `There are strong incumbents, but your concept can differentiate through service levels and price transparency.`,
    },
    revenueModel: {
      ...sampleEvaluation.revenueModel,
      analysis: `Revenue can come from booking fees, memberships, and add-on services, with solid potential for high margins if execution is lean.`,
    },
    risks: {
      ...sampleEvaluation.risks,
      analysis: `Main risks include market education, customer retention, and maintaining service quality across partners.`,
    },
    suggestions: sampleEvaluation.suggestions,
    finalScore: sampleEvaluation.finalScore,
  };
};
