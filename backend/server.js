require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { runStartupAgent } = require('./agent');
const { readMemory, clearMemory, deleteProject } = require('./memory');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', groqConfigured: Boolean(process.env.GROQ_API_KEY), message: 'LaunchMate AI backend running' });
});

app.post('/api/generate-startup', async (req, res) => {
  try {
    if (!req.body.startupIdea) return res.status(400).json({ error: 'startupIdea is required' });
    const output = await runStartupAgent(req.body);
    res.json(output);
  } catch (error) {
    res.status(500).json({ error: 'Agent failed', details: error.message });
  }
});

app.get('/api/memory', (req, res) => res.json(readMemory()));

app.delete('/api/memory', (req, res) => res.json(clearMemory()));

app.delete('/api/memory/:id', (req, res) => res.json(deleteProject(req.params.id)));

app.listen(PORT, () => console.log(`LaunchMate AI backend running on http://localhost:${PORT}`));
