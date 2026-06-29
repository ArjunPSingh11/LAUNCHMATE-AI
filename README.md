# LaunchMate AI — Agentic Startup Builder

LaunchMate AI is a multi-page agentic AI web application that converts a raw startup idea into a complete startup plan using an LLM, tools, persistent memory, planning, autonomous decisions and a polished SaaS-style frontend.

## What I Built

A real-world AI Startup Builder where the user enters a startup idea, budget, audience, industry and location. The agent then plans the workflow, selects tools, runs tools, reasons over the result, saves memory and generates a complete startup dashboard.

## Why This Is Agentic

This is not a simple chatbot.

Traditional chatbot:

```text
User Input → LLM → Response
```

LaunchMate AI workflow:

```text
User Input
↓
Planning Step
↓
Memory Read
↓
Tool Selection
↓
Tool Usage
↓
LLM / Fallback Reasoning
↓
Final Startup Report
↓
Memory Save
↓
Interactive Multi-page Dashboard
```

## Agent Workflow

1. The user enters a startup idea.
2. The agent creates a plan.
3. It reads previous startup memory.
4. It selects tools based on the input.
5. It runs custom tools.
6. It uses Groq LLM if API key is available.
7. If Groq is unavailable, it uses fallback demo reasoning.
8. It saves the startup project to JSON memory.
9. It displays the final report in a polished dashboard.

## Tools Used

### 1. Market Fit Analyzer
Needed to score the startup idea based on problem clarity, audience and market demand.

### 2. Cost Estimator
Needed because budget affects MVP strategy, tech stack and launch plan.

### 3. Competitor Research Tool
Needed to simulate web-style competitor analysis and identify differentiation opportunities.

### 4. Pitch Deck Generator
Needed to convert the startup analysis into investor-style slide content.

## Memory Implementation

Memory is stored in:

```text
backend/memory.json
```

Each saved project includes:

```js
{
  id,
  date,
  startupIdea,
  budget,
  targetAudience,
  location,
  industry,
  result,
  toolsUsed,
  decisionLog,
  pitchDeck
}
```

If the backend is not running, the frontend uses localStorage fallback memory for demo safety.

## Bonus Features Included

- Multi-page SaaS interface
- Groq API integration
- Persistent JSON memory
- Fallback demo data if API key is missing
- Custom tools
- Workflow visualization
- Agent decision timeline
- Investor Review mode
- AI Co-Founder modal
- Pitch deck page
- Export TXT report
- Responsive frontend
- Login page with demo credentials
- Toast notifications
- Mobile sidebar drawer
- Keyboard shortcut Ctrl + K
- Searchable history
- Animated cards, loader, buttons and score meter

## Demo Login Credentials

```text
Email: admin@launchmate.ai
Password: admin123
```

## Tech Stack

Frontend:

- HTML
- CSS
- Vanilla JavaScript

Backend:

- Node.js
- Express.js
- Groq API
- JSON file memory

## How To Run Locally

### 1. Open backend folder

```bash
cd backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add API key

Create `.env` file inside backend:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=5000
```

The app still works without the API key using fallback demo data.

### 4. Start backend

```bash
npm start
```

Backend runs at:

```text
http://localhost:5000
```

### 5. Open frontend

Open this file in browser:

```text
frontend/login.html
```

For best results, use VS Code Live Server.

## Pages

- `login.html` — login page
- `dashboard.html` — overview page
- `new-project.html` — startup input page
- `project-report.html` — final report page
- `history.html` — saved projects
- `tools.html` — tool explanation page
- `pitch-deck.html` — pitch deck preview
- `settings.html` — API status, clear memory and logout



## Future Improvements

- Real web search API
- PDF export
- Real database like MongoDB
- Full RAG implementation
- Knowledge graph visualization
- More advanced multi-agent orchestration with LangGraph or CrewAI
