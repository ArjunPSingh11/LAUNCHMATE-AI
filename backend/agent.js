const { v4: uuidv4 } = require('uuid');
const { readMemory, addProject } = require('./memory');
const { marketFitAnalyzer, costEstimator, competitorResearch, pitchDeckGenerator } = require('./tools');

function fallbackResult(input, toolOutputs) {
  const score = toolOutputs.market.finalIdeaScore;
  const name = input.industry ? `${input.industry}Pilot AI` : 'LaunchPilot AI';
  const lowScore = score < 7;
  return {
    startupName: name.replace(/\s+/g, ''),
    tagline: 'From raw idea to market-ready startup plan.',
    ideaScore: score,
    targetAudience: input.targetAudience || 'Early adopters and budget-conscious users',
    problem: `${input.targetAudience || 'Users'} need a simpler, cheaper and more personalized way to solve this problem.`,
    solution: `${name} provides an AI-guided workflow that helps users get results faster with lower cost.`,
    competitors: toolOutputs.competitors.competitors,
    mvpFeatures: ['Landing page + waitlist', 'User onboarding form', 'AI recommendation engine', 'Progress dashboard', 'Feedback collection', 'Basic payment flow'],
    techStack: toolOutputs.cost.suggestedTechStack,
    revenueModel: 'Freemium model with ₹99-₹299/month premium plan, B2B packages and affiliate partnerships.',
    marketingPlan: 'Start with social media content, campus/community ambassadors, referral rewards, niche WhatsApp/Discord groups and creator collaborations.',
    costEstimate: toolOutputs.cost,
    risks: [
      { type: 'Market Risk', level: toolOutputs.market.riskLevel, solution: 'Validate with 50-100 users before building full product.' },
      { type: 'Competition Risk', level: 'Medium', solution: 'Win through localization, pricing and better onboarding.' },
      { type: 'Technical Risk', level: 'Medium', solution: 'Start with one core feature and use reliable APIs.' },
      { type: 'Financial Risk', level: String(input.budget).toLowerCase().includes('low') ? 'High' : 'Medium', solution: 'Use free tiers and build MVP first.' }
    ],
    pivotSuggestion: lowScore ? 'Narrow the audience further and focus on one painful problem with a paid early adopter group.' : 'No major pivot needed. Start with a lean MVP and test demand.',
    investorReview: {
      strengths: ['Clear niche', 'Low-cost MVP possible', 'Strong demo potential'],
      weaknesses: ['Needs real customer validation', 'Competitor data is simulated unless web API is added'],
      fundingReadiness: score >= 8 ? 'Good for pre-seed discussion after traction' : 'Needs validation before funding'
    }
  };
}

async function callGroq(input, toolOutputs, memorySummary) {
  if (!process.env.GROQ_API_KEY) return null;
  const prompt = `You are LaunchMate AI, an agentic startup consultant. Return ONLY valid JSON.
User input: ${JSON.stringify(input)}
Memory summary: ${JSON.stringify(memorySummary)}
Tool outputs: ${JSON.stringify(toolOutputs)}
Create startupName, tagline, ideaScore, targetAudience, problem, solution, competitors, mvpFeatures, techStack, revenueModel, marketingPlan, risks, pivotSuggestion and investorReview.`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4
    })
  });

  if (!response.ok) return null;
  const data = await response.json();
  const text = data.choices?.[0]?.message?.content || '';
  const clean = text.replace(/```json|```/g, '').trim();
  try { return JSON.parse(clean); } catch { return null; }
}

async function runStartupAgent(input) {
  const memory = readMemory();
  const memorySummary = memory.projects.slice(0, 3).map((p) => ({ id: p.id, idea: p.startupIdea, score: p.result?.ideaScore }));

  const plan = [
    'Understand the startup idea and user constraints',
    'Read memory for previous startup ideas',
    'Select Market Fit, Competitor, Cost and Pitch tools',
    'Run tools and collect structured results',
    'Use LLM reasoning to generate final plan',
    'Save the project to persistent memory'
  ];

  const decisionLog = [
    'Startup input detected, so agent started planning workflow.',
    'Budget field provided, so Cost Estimator tool was selected.',
    'Market/location field provided, so Competitor Research tool was selected.',
    'Final report needed, so Pitch Deck Generator tool was selected.',
    memorySummary.length ? 'Previous memory found and used for context.' : 'No previous memory found, starting fresh.'
  ];

  const market = marketFitAnalyzer(input);
  const cost = costEstimator(input);
  const competitors = competitorResearch(input);
  const fallback = fallbackResult(input, { market, cost, competitors });
  const llmResult = await callGroq(input, { market, cost, competitors }, memorySummary);
  const result = { ...fallback, ...(llmResult || {}) };
  result.costEstimate = result.costEstimate || cost;
  result.competitors = result.competitors || competitors.competitors;
  const pitch = pitchDeckGenerator(result);
  result.pitchDeck = result.pitchDeck || pitch.slides;

  const toolsUsed = [market, cost, competitors, pitch].map((tool) => ({ toolName: tool.toolName, whyNeeded: tool.whyNeeded }));

  const project = {
    id: uuidv4(),
    date: new Date().toISOString(),
    startupIdea: input.startupIdea,
    budget: input.budget,
    targetAudience: input.targetAudience,
    location: input.location,
    industry: input.industry,
    notes: input.notes,
    plan,
    toolsUsed,
    decisionLog,
    result,
    pitchDeck: result.pitchDeck
  };

  addProject(project);
  return { plan, toolsUsed, memoryUsed: { recentProjects: memorySummary }, decisionLog, result, project };
}

module.exports = { runStartupAgent };
