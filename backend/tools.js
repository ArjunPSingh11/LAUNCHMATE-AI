function marketFitAnalyzer({ startupIdea, targetAudience, location, industry }) {
  const text = `${startupIdea} ${targetAudience} ${location} ${industry}`.toLowerCase();
  let score = 6.5;
  if (targetAudience && targetAudience.length > 6) score += 0.8;
  if (location && location.length > 2) score += 0.5;
  if (text.includes('student') || text.includes('college')) score += 0.6;
  if (text.includes('ai') || text.includes('automation')) score += 0.5;
  if (text.includes('low budget')) score -= 0.2;
  score = Math.min(9.3, Math.max(4.5, score));

  return {
    toolName: 'Market Fit Analyzer',
    whyNeeded: 'Checks whether the idea has a clear problem, audience and demand before generating the business plan.',
    problemClarityScore: Math.round((score - 0.4) * 10) / 10,
    targetAudienceScore: Math.round((score + 0.1) * 10) / 10,
    marketDemandScore: Math.round(score * 10) / 10,
    riskLevel: score >= 8 ? 'Medium' : score >= 6.5 ? 'Medium-High' : 'High',
    finalIdeaScore: Math.round(score * 10) / 10
  };
}

function costEstimator({ budget, industry, startupIdea }) {
  const low = String(budget).toLowerCase().includes('low') || String(budget).includes('50000');
  return {
    toolName: 'Cost Estimator',
    whyNeeded: 'Estimates MVP cost and chooses a budget-friendly tech plan instead of blindly suggesting expensive features.',
    mvpCostEstimate: low ? '₹15,000 - ₹60,000' : '₹80,000 - ₹3,00,000',
    monthlyOperatingCost: low ? '₹1,000 - ₹6,000' : '₹8,000 - ₹30,000',
    freeAlternatives: ['Vercel/Netlify free hosting', 'Supabase free tier', 'Google Forms for early validation', 'Canva for pitch assets'],
    suggestedTechStack: ['HTML/CSS/JS or React', 'Node.js + Express', 'Supabase/MongoDB', 'Groq/Gemini API', 'Razorpay for payments'],
    note: `For ${industry || 'this industry'}, start with a landing page + waitlist + one core AI feature.`
  };
}

function competitorResearch({ startupIdea, location, industry }) {
  const area = location || 'India';
  const base = industry || 'startup';
  return {
    toolName: 'Competitor Research Tool',
    whyNeeded: 'Simulates web research to identify alternatives, strengths, weaknesses and differentiation opportunities.',
    competitors: [
      { name: `${base} Market Leader`, strengths: 'Strong brand and large user base', weaknesses: 'Generic experience and expensive plans' },
      { name: `Local ${area} Alternative`, strengths: 'Understands local audience', weaknesses: 'Weak technology and poor design' },
      { name: 'Global AI Tool', strengths: 'Advanced AI features', weaknesses: 'Not localized for Indian users or student budgets' },
      { name: 'Manual/Offline Solution', strengths: 'Trusted and familiar', weaknesses: 'Slow, not scalable and hard to personalize' }
    ],
    differentiationOpportunity: `Position the product as affordable, localized, fast and beginner-friendly for ${area}.`
  };
}

function pitchDeckGenerator(analysis) {
  return {
    toolName: 'Pitch Deck Generator Tool',
    whyNeeded: 'Turns the analysis into investor-style slide content for demo and presentation.',
    slides: [
      { title: 'Problem', content: analysis.problem || 'Users face an expensive and confusing process.' },
      { title: 'Solution', content: analysis.solution || 'A simple AI-powered product that guides users step by step.' },
      { title: 'Target Market', content: analysis.targetAudience || 'Early adopters in the selected niche.' },
      { title: 'Product', content: (analysis.mvpFeatures || []).join(', ') },
      { title: 'Competition', content: 'Existing tools are either costly, generic or not localized.' },
      { title: 'Revenue Model', content: analysis.revenueModel || 'Freemium + premium subscription.' },
      { title: 'Go-To-Market', content: analysis.marketingPlan || 'Campus ambassadors, social media and referral campaigns.' },
      { title: 'Roadmap', content: 'MVP → beta users → feedback → premium launch.' }
    ]
  };
}

module.exports = { marketFitAnalyzer, costEstimator, competitorResearch, pitchDeckGenerator };
