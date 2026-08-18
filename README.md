# 🚀 LaunchMate AI — AI-Powered Startup Planning Assistant

LaunchMate AI is a web application that transforms a raw startup idea into a structured startup plan using an **agent-style workflow, specialized analysis tools, LLM reasoning, and persistent project memory**.

Users can provide details such as their startup idea, budget, target audience, industry, location, and notes. The application processes this information through multiple analysis stages and presents the results through a multi-page SaaS-style dashboard.

> **Note:** LaunchMate AI is currently a portfolio/learning project. Some analysis features, such as competitor research, use simulated data rather than live web research.

---

## 📸 Preview

### 🏠 Dashboard

<p align="center">
  <img src="Screenshots/Dashboard.jpeg" width="90%" alt="LaunchMate AI Dashboard">
</p>

### 🚀 Create a Startup Project

<p align="center">
  <img src="Screenshots/new_project.jpeg" width="90%" alt="LaunchMate AI New Project">
</p>

### 📊 Generated Startup Report

<p align="center">
  <img src="Screenshots/project_report.png" width="90%" alt="LaunchMate AI Project Report">
</p>

---

## ✨ What Can LaunchMate AI Do?

LaunchMate AI helps explore and evaluate a startup idea through multiple stages:

* 📊 Market fit analysis
* 💰 MVP cost estimation
* 🏆 Competitor-style analysis
* 🤖 LLM-powered startup reasoning
* 💾 Persistent project memory
* 📋 Structured startup report generation
* 🎤 Pitch deck generation
* 📈 Investor Review
* 🧠 AI Co-Founder interface
* 🔎 Project history and search
* 📄 TXT report export

---

## 🧠 How It Works

Unlike a basic chatbot that follows:

```text
User Input
    ↓
LLM
    ↓
Response
```

LaunchMate AI uses a multi-stage workflow:

```text
User Input
    ↓
Read Recent Project Memory
    ↓
Create Startup Analysis Plan
    ↓
Run Specialized Tools
    ├── Market Fit Analyzer
    ├── Cost Estimator
    └── Competitor Research
    ↓
LLM Reasoning (Groq)
    ↓
Generate Startup Report
    ↓
Generate Pitch Deck
    ↓
Save Project to Persistent Memory
    ↓
Interactive Dashboard
```

The backend coordinates these stages through the startup agent, while the specialized analysis logic is separated into individual tools.

---

## 🛠️ Specialized Tools

### 📊 Market Fit Analyzer

Evaluates the startup idea using factors such as:

* Target audience
* Location
* Industry
* Startup idea
* Relevant keywords

It produces scores for areas such as problem clarity, target audience, market demand, and an overall idea score.

### 💰 Cost Estimator

Provides an approximate MVP and monthly operating cost based on the supplied budget.

It also suggests:

* Budget-friendly technology options
* Free alternatives
* A starting MVP strategy

### 🏆 Competitor Research

Currently provides **simulated competitor analysis** based on the selected industry and location.

It generates example competitor categories and suggests possible differentiation opportunities.

> Live web search is planned for a future version.

### 🎤 Pitch Deck Generator

Converts the generated startup analysis into structured investor-style slides covering areas such as:

* Problem
* Solution
* Target Market
* Product
* Competition
* Revenue Model
* Go-To-Market
* Roadmap

---

## 🤖 LLM Integration

LaunchMate AI integrates with the **Groq API** for LLM-powered reasoning.

The backend combines the user's startup information, recent project context, and structured tool outputs before sending them to the LLM.

The model generates structured startup information including:

* Startup name
* Tagline
* Idea score
* Target audience
* Problem
* Solution
* MVP features
* Technology stack
* Revenue model
* Marketing plan
* Risks
* Pivot suggestion
* Investor review

If a Groq API key is unavailable or the API request fails, the application uses built-in fallback reasoning so the project can still be explored locally.

---

## 💾 Project Memory

LaunchMate AI stores generated projects in:

```text
backend/memory.json
```

Each project can contain information such as:

```js
{
  id,
  date,
  startupIdea,
  budget,
  targetAudience,
  location,
  industry,
  notes,
  plan,
  toolsUsed,
  decisionLog,
  result,
  pitchDeck
}
```

The backend provides stored project information to the frontend so previous startup analyses can be displayed through the application.

The frontend also maintains fallback data using `localStorage` when the backend cannot be reached.

---

## 🖥️ Application Pages

| Page                  | Purpose                                |
| --------------------- | -------------------------------------- |
| `login.html`          | Demo login                             |
| `dashboard.html`      | Project overview and statistics        |
| `new-project.html`    | Enter startup information              |
| `project-report.html` | View generated startup analysis        |
| `history.html`        | Browse previous projects               |
| `tools.html`          | Explore analysis tools                 |
| `pitch-deck.html`     | View generated pitch deck              |
| `settings.html`       | API status, memory controls and logout |

---

## 🎨 UI & UX Features

* Responsive SaaS-style interface
* Dashboard cards and score meters
* Animated loading states
* Toast notifications
* Mobile sidebar drawer
* Searchable project history
* Keyboard shortcut (`Ctrl + K`)
* Demo login flow
* Project navigation
* TXT report export
* Investor Review interface
* AI Co-Founder modal

---

## 🏗️ Project Structure

```text
LAUNCHMATE-AI/
│
├── backend/
│   ├── agent.js
│   ├── tools.js
│   ├── memory.js
│   ├── memory.json
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── login.html
│   ├── dashboard.html
│   ├── new-project.html
│   ├── project-report.html
│   ├── history.html
│   ├── tools.html
│   ├── pitch-deck.html
│   ├── settings.html
│   ├── script.js
│   └── style.css
│
├── screenshots/
│   ├── Dashboard.png
│   ├── new_project.png
│   └── project_report.png
│
└── README.md
```

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* Vanilla JavaScript

### Backend

* Node.js
* Express.js
* Groq API
* JSON-based persistence

### Development

* Git & GitHub
* AI-assisted development tools

---

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/ArjunPSingh11/LAUNCHMATE-AI.git
cd LAUNCHMATE-AI
```

### 2. Install dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` directory:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=5000
```

The application can still run in fallback/demo mode without a Groq API key.

### 4. Start the backend

```bash
npm start
```

The backend runs on:

```text
http://localhost:5000
```

### 5. Open the frontend

Open:

```text
frontend/login.html
```

Using VS Code Live Server is recommended for local development.

---

## 🔐 Demo Login

For local/demo use:

```text
Email: admin@launchmate.ai
Password: admin123
```

> These credentials are included only for demonstrating the frontend login flow.

---

## ⚠️ Current Limitations

LaunchMate AI is currently a **portfolio/learning project**, not a production-ready startup intelligence platform.

Current limitations include:

* Competitor research uses simulated data
* No live web search
* JSON file used instead of a production database
* No full RAG pipeline
* No advanced multi-agent framework
* Demo authentication rather than production authentication
* Analysis tools use deterministic/rule-based logic
* LLM output depends on the configured Groq API

---

## 🔮 Future Improvements

Planned improvements include:

* 🌐 Real web search integration
* 🔎 Live competitor research
* 🗄️ MongoDB or another production database
* 📚 Full RAG pipeline
* 📄 PDF report export
* 🧠 Knowledge graph visualization
* 🤝 More advanced agent orchestration
* LangGraph / CrewAI exploration
* 🔐 Production authentication
* ☁️ Deployment and production infrastructure

---

## 🤝 AI-Assisted Development

AI coding tools were used extensively during the development of LaunchMate AI.

The project was also an opportunity to explore how AI-assisted development can be combined with conventional web development concepts such as:

* Frontend/backend integration
* REST API communication
* LLM API integration
* Tool-based workflows
* Structured data processing
* Persistent application state
* UI/UX design
* Error and fallback handling

The project serves as a hands-on learning experience for understanding how AI tools can be used alongside software development to build and iterate on complete applications.

---

## 📌 Project Status

**Portfolio / Learning Project — Active Development**

LaunchMate AI currently demonstrates an AI-assisted startup planning workflow with specialized analysis tools, Groq-powered reasoning, persistent project memory, and a multi-page frontend.

The next stage is to replace simulated capabilities with real external data sources and production-oriented infrastructure.

---

## 👨‍💻 Author

**Arjun Pratap Singh**

[GitHub Repository](https://github.com/ArjunPSingh11/LAUNCHMATE-AI)
