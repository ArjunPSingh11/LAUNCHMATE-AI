const API = 'http://localhost:5000/api';
const demoUser = { email: 'admin@launchmate.ai', password: 'admin123' };
let memoryCache = { projects: [] };
let slideIndex = 0;

function $(id) { return document.getElementById(id); }
function toast(msg) { const t = $('toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2600); }
function showLoader(v = true) { const l = $('loader'); if (l) l.classList.toggle('show', v); }
function isLogged() { return localStorage.getItem('launchmateLogin') === 'true'; }
function latestProject() { return JSON.parse(localStorage.getItem('latestProject') || 'null'); }
function saveLatest(p) { localStorage.setItem('latestProject', JSON.stringify(p)); }
function pageName() { return location.pathname.split('/').pop(); }
function protect() { if (pageName() !== 'login.html' && pageName() !== 'index.html' && !isLogged()) location.href = 'login.html'; }
function logout() { localStorage.removeItem('launchmateLogin'); toast('Logged out'); setTimeout(() => location.href = 'login.html', 500); }
function closeModal() { $('modal')?.classList.remove('show'); }
function openModal(html) { $('modalContent').innerHTML = html; $('modal').classList.add('show'); }
function copyText(text) { navigator.clipboard.writeText(text || '').then(() => toast('Copied')); }
function downloadText(filename, text) { const blob = new Blob([text], { type: 'text/plain' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; a.click(); URL.revokeObjectURL(a.href); toast('Downloaded'); }

async function api(path, options = {}) {
  const res = await fetch(API + path, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (!res.ok) throw new Error('API error');
  return res.json();
}
async function loadMemory() { try { memoryCache = await api('/memory'); } catch { memoryCache = JSON.parse(localStorage.getItem('demoMemory') || '{"projects":[]}'); } return memoryCache; }
function setDemoMemory(p) { const m = JSON.parse(localStorage.getItem('demoMemory') || '{"projects":[]}'); m.projects.unshift(p); localStorage.setItem('demoMemory', JSON.stringify(m)); }

function baseCards() {
  const p = latestProject();
  return `
  <div class="hero"><h1>Build investor-ready startup plans with an agent, not a chatbot.</h1><p class="muted">LaunchMate plans steps, chooses tools, uses memory, analyzes results and generates reports.</p><div class="row-actions"><a class="btn primary" href="new-project.html">Create New Startup</a><a class="btn" href="tools.html">View Agent Tools</a></div></div>
  <div class="grid cols-4" style="margin-top:18px">
    <div class="card"><p class="muted">Projects</p><div class="kpi">${memoryCache.projects.length}</div></div>
    <div class="card"><p class="muted">Tools</p><div class="kpi">4</div></div>
    <div class="card"><p class="muted">Agents</p><div class="kpi">3</div></div>
    <div class="card"><p class="muted">Latest Score</p><div class="kpi">${p?.result?.ideaScore || '--'}</div></div>
  </div>`;
}

function renderDashboard() {
  const recent = memoryCache.projects.slice(0, 3).map(p => `<div class="card"><h3>${p.result?.startupName || p.startupIdea}</h3><p class="muted">${new Date(p.date).toLocaleString()}</p><p>${p.startupIdea}</p><button class="btn" onclick='viewProject(${JSON.stringify(p.id)})'>View Report</button></div>`).join('') || `<div class="empty">No projects yet. Create your first startup plan.</div>`;
  $('pageRoot').innerHTML = baseCards() + `<h2>Agent Workflow</h2><div class="workflow"><div class="step active">1 Planning</div><div class="step">2 Tool Selection</div><div class="step">3 Tool Usage</div><div class="step">4 Analysis</div><div class="step">5 Memory Save</div><div class="step">6 Report</div></div><h2>Recent Projects</h2><div class="grid cols-3">${recent}</div>`;
}

function renderNewProject() {
  $('pageRoot').innerHTML = `<div class="panel"><h2>New Startup Project</h2><p class="muted">Enter a raw idea. The agent will plan, select tools, use them, analyze, save memory and generate a dashboard.</p><form id="projectForm" class="grid cols-2"><div class="field"><label>Startup Idea</label><textarea id="startupIdea" required placeholder="AI fitness app for college students"></textarea></div><div><div class="field"><label>Budget</label><input id="budget" placeholder="Low / ₹50,000"></div><div class="field"><label>Target Audience</label><input id="targetAudience" placeholder="College students"></div></div><div class="field"><label>Location / Market</label><input id="location" placeholder="India"></div><div class="field"><label>Industry</label><select id="industry"><option>Fitness</option><option>Education</option><option>Finance</option><option>Health</option><option>Productivity</option><option>Other</option></select></div><div class="field" style="grid-column:1/-1"><label>Notes</label><textarea id="notes" placeholder="Any special requirement"></textarea></div><div class="row-actions"><button class="btn primary">Generate Startup Plan</button><button class="btn" type="button" id="demoFill">Demo Mode</button></div></form></div>`;
  $('demoFill').onclick = () => { $('startupIdea').value = 'AI study and career mentor for tier-2 college students'; $('budget').value = 'Low budget under ₹50,000'; $('targetAudience').value = 'Indian college students'; $('location').value = 'India'; $('industry').value = 'Education'; $('notes').value = 'Should help with DSA, projects and internship roadmap'; toast('Demo filled'); };
  $('projectForm').onsubmit = generateProject;
}

async function generateProject(e) {
  e.preventDefault(); showLoader(true);
  const body = ['startupIdea', 'budget', 'targetAudience', 'location', 'industry', 'notes'].reduce((o, id) => (o[id] = $(id).value, o), {});
  try {
    const data = await api('/generate-startup', { method: 'POST', body: JSON.stringify(body) });
    saveLatest(data.project); toast('Agent generated report'); location.href = 'project-report.html';
  } catch (err) {
    const demo = makeLocalFallback(body); saveLatest(demo); setDemoMemory(demo); toast('Backend/API missing, fallback demo generated'); location.href = 'project-report.html';
  } finally { showLoader(false); }
}
function makeLocalFallback(b) {
  return { id: Date.now().toString(), date: new Date().toISOString(), startupIdea: b.startupIdea, budget: b.budget, targetAudience: b.targetAudience, location: b.location, industry: b.industry, plan: ['Understand idea', 'Read memory', 'Select tools', 'Run tools', 'Analyze', 'Save report'], toolsUsed: [{ toolName: 'Market Fit Analyzer', whyNeeded: 'Score idea demand' }, { toolName: 'Cost Estimator', whyNeeded: 'Estimate MVP budget' }, { toolName: 'Competitor Tool', whyNeeded: 'Find alternatives' }, { toolName: 'Pitch Tool', whyNeeded: 'Create slides' }], decisionLog: ['Idea received', 'Budget is low so cost tool selected', 'Competition exists so competitor tool selected', 'Report saved to local fallback memory'], result: { startupName: 'LaunchPilot AI', tagline: 'Build smarter, launch faster.', ideaScore: 8.1, targetAudience: b.targetAudience, problem: 'Users need a simple and affordable solution.', solution: 'An AI-powered guided workflow.', competitors: [{ name: 'Generic App', strengths: 'Known brand', weaknesses: 'Costly and generic' }], mvpFeatures: ['Landing page', 'AI planner', 'Dashboard', 'Feedback form'], techStack: ['HTML', 'CSS', 'JS', 'Node', 'Groq'], revenueModel: 'Freemium + premium plan', marketingPlan: 'Social content, referrals and community launch', costEstimate: { mvpCostEstimate: '₹15,000 - ₹60,000', monthlyOperatingCost: '₹1,000 - ₹6,000' }, risks: [{ type: 'Market Risk', level: 'Medium', solution: 'Validate with users' }], pivotSuggestion: 'Focus on one niche first.', investorReview: { strengths: ['Clear niche'], weaknesses: ['Needs validation'], fundingReadiness: 'Early' } }, pitchDeck: [{ title: 'Problem', content: 'Users need a better solution.' }, { title: 'Solution', content: 'AI guided startup workflow.' }, { title: 'Market', content: b.targetAudience }, { title: 'Revenue', content: 'Freemium model' }] };
}

function projectHtml(p) { if (!p) return `<div class="empty">No report found. <a class="btn primary" href="new-project.html">Create Project</a></div>`; const r = p.result; const comp = (r.competitors || []).map(c => `<div class="card"><h3>${c.name}</h3><p><b>Strength:</b> ${c.strengths}</p><p><b>Weakness:</b> ${c.weaknesses}</p></div>`).join(''); return `<div class="hero"><h1>${r.startupName}</h1><p>${r.tagline}</p><div class="row-actions"><button class="btn primary" onclick="downloadReport()">Download TXT Report</button><button class="btn" onclick="askCofounder()">Ask AI Co-Founder</button><button class="btn" onclick="investorMode()">Investor Review</button></div></div><div class="grid cols-3" style="margin-top:18px"><div class="card"><div class="score" style="--score:${(r.ideaScore || 0) * 10}"><span>${r.ideaScore}/10</span></div><p class="muted" style="text-align:center">Startup Health Score</p></div><div class="card"><h3>Revenue Model</h3><p>${r.revenueModel}</p></div><div class="card"><h3>Cost</h3><p>${r.costEstimate?.mvpCostEstimate || 'Not available'}</p><p class="muted">Monthly: ${r.costEstimate?.monthlyOperatingCost || 'N/A'}</p></div></div><h2>Agent Decision Timeline</h2><div class="panel timeline">${(p.decisionLog || []).map(x => `<div>${x}</div>`).join('')}</div><h2>Tools Used</h2><div>${(p.toolsUsed || []).map(t => `<span class="badge">${t.toolName}</span>`).join('')}</div><div class="grid cols-2" style="margin-top:18px"><div class="card"><h3>Problem</h3><p>${r.problem}</p></div><div class="card"><h3>Solution</h3><p>${r.solution}</p></div><div class="card"><h3>MVP Roadmap</h3><ul>${(r.mvpFeatures || []).map(f => `<li>${f}</li>`).join('')}</ul></div><div class="card"><h3>Tech Stack</h3><p>${(r.techStack || []).join(', ')}</p></div><div class="card"><h3>Marketing Plan</h3><p>${r.marketingPlan}</p></div><div class="card"><h3>Pivot Suggestion</h3><p>${r.pivotSuggestion}</p></div></div><h2>Competitors</h2><div class="grid cols-3">${comp}</div><h2>Risk Radar</h2><div class="grid cols-4">${(r.risks || []).map(x => `<div class="card"><h3>${x.type}</h3><p class="badge">${x.level}</p><p>${x.solution}</p></div>`).join('')}</div>`; }
function renderReport() { $('pageRoot').innerHTML = projectHtml(latestProject()); }
function viewProject(id) { const p = memoryCache.projects.find(x => x.id === id); if (p) { saveLatest(p); location.href = 'project-report.html'; } }
function downloadReport() { const p = latestProject(); downloadText(`${p.result.startupName}-report.txt`, JSON.stringify(p, null, 2)); }
function askCofounder() { openModal(`<h2>AI Co-Founder Mode</h2><p class="muted">Demo interactive advisor based on latest report.</p><div class="field"><input id="coq" placeholder="Ask about pricing, MVP or marketing"></div><button class="btn primary" onclick="document.getElementById('coa').textContent='Co-Founder says: Start with one painful problem, validate with 50 users, then build only the most requested feature.'">Ask</button><p id="coa"></p>`); }
function investorMode() { const r = latestProject()?.result?.investorReview; openModal(`<h2>Investor Review</h2><p><b>Strengths:</b> ${(r?.strengths || []).join(', ')}</p><p><b>Weaknesses:</b> ${(r?.weaknesses || []).join(', ')}</p><p><b>Funding Readiness:</b> ${r?.fundingReadiness || 'Early'}</p>`); }

function renderHistory() { const q = `<input class="field search" id="searchBox" placeholder="Search startup ideas...">`; const list = () => memoryCache.projects.filter(p => (p.startupIdea || '').toLowerCase().includes(($('searchBox')?.value || '').toLowerCase())).map(p => `<div class="card"><h3>${p.result?.startupName || 'Startup Project'}</h3><p>${p.startupIdea}</p><p class="muted">${new Date(p.date).toLocaleString()}</p><div class="row-actions"><button class="btn primary" onclick='viewProject(${JSON.stringify(p.id)})'>View Report</button><button class="btn" onclick='copyText(${JSON.stringify(p.startupIdea)})'>Copy Summary</button><button class="btn danger" onclick='deleteOne(${JSON.stringify(p.id)})'>Delete</button></div></div>`).join('') || '<div class="empty">No matching history.</div>'; $('pageRoot').innerHTML = `${q}<div id="historyList" class="grid cols-3" style="margin-top:18px"></div>`; $('historyList').innerHTML = list(); $('searchBox').oninput = () => $('historyList').innerHTML = list(); }
async function deleteOne(id) { if (!confirm('Delete this project?')) return; try { await api('/memory/' + id, { method: 'DELETE' }); } catch { } await loadMemory(); renderHistory(); toast('Deleted'); }

function renderTools() { const tools = ['Market Fit Analyzer', 'Cost Estimator', 'Competitor Research Tool', 'Pitch Deck Generator Tool']; $('pageRoot').innerHTML = `<div class="grid cols-2">${tools.map(t => `<div class="card"><h2>${t}</h2><p class="muted">Status: Active</p><p>This custom tool is used by the agent during autonomous workflow.</p><button class="btn primary" onclick="openModal('<h2>${t}</h2><p>Sample output generated. This button works and opens a modal.</p>')">Try Tool</button></div>`).join('')}</div>`; }
function renderPitch() { const p = latestProject(); const slides = p?.pitchDeck || p?.result?.pitchDeck || []; function draw() { const s = slides[slideIndex] || { title: 'No Pitch Deck', content: 'Generate a startup plan first.' }; $('slideBox').innerHTML = `<div class="slide"><p class="muted">Slide ${slides.length ? slideIndex + 1 : 0}/${slides.length}</p><h1>${s.title}</h1><p>${s.content}</p></div>`; } $('pageRoot').innerHTML = `<div class="panel slides"><div id="slideBox"></div><div class="row-actions" style="margin-top:18px"><button class="btn" id="prevSlide">Previous</button><button class="btn primary" id="nextSlide">Next</button><button class="btn" id="copySlide">Copy Slide</button><button class="btn success" id="downloadDeck">Download Pitch Deck Text</button></div></div>`; draw(); $('prevSlide').onclick = () => { slideIndex = Math.max(0, slideIndex - 1); draw() }; $('nextSlide').onclick = () => { slideIndex = Math.min(slides.length - 1, slideIndex + 1); draw() }; $('copySlide').onclick = () => copyText(JSON.stringify(slides[slideIndex] || {})); $('downloadDeck').onclick = () => downloadText('pitch-deck.txt', slides.map((s, i) => `Slide ${i + 1}: ${s.title}\n${s.content}`).join('\n\n')); }
function renderSettings() { $('pageRoot').innerHTML = `<div class="grid cols-2"><div class="card"><h2>User Profile</h2><p>Email: admin@launchmate.ai</p><p>Role: Demo Founder</p><button class="btn danger" data-logout>Logout</button></div><div class="card"><h2>App Settings</h2><button class="btn" id="statusBtn">Check API Status</button><button class="btn danger" id="clearBtn">Clear Memory</button><p id="statusText" class="muted"></p></div></div>`; $('statusBtn').onclick = async () => { try { const h = await api('/health'); $('statusText').textContent = `Backend OK. Groq configured: ${h.groqConfigured}`; } catch { $('statusText').textContent = 'Backend not running. Fallback mode available.' } }; $('clearBtn').onclick = async () => { if (confirm('Clear all memory?')) { try { await api('/memory', { method: 'DELETE' }); } catch { localStorage.removeItem('demoMemory') } localStorage.removeItem('latestProject'); toast('Memory cleared'); } }; document.querySelectorAll('[data-logout]').forEach(b => b.onclick = logout); }

async function init() {
  if (pageName() === 'login.html') { $('loginForm').onsubmit = (e) => { e.preventDefault(); if ($('email').value === demoUser.email && $('password').value === demoUser.password) { localStorage.setItem('launchmateLogin', 'true'); toast('Login successful'); setTimeout(() => location.href = 'dashboard.html', 500) } else toast('Invalid credentials'); }; return; }
  protect(); document.querySelectorAll('[data-logout]').forEach(b => b.onclick = logout); $('hamb')?.addEventListener('click', () => $('sidebar').classList.toggle('open')); $('cmdBtn')?.addEventListener('click', () => openModal('<h2>Quick Command</h2><p><a class="btn" href="new-project.html">New Project</a> <a class="btn" href="history.html">History</a></p>'));
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('cmdBtn')?.click(); } });
  document.querySelectorAll('.nav a').forEach(a => { if (a.getAttribute('href') === pageName()) a.classList.add('active'); });
  await loadMemory();
  const page = pageName();
  if (page === 'dashboard.html') renderDashboard();
  if (page === 'new-project.html') renderNewProject();
  if (page === 'project-report.html') renderReport();
  if (page === 'history.html') renderHistory();
  if (page === 'tools.html') renderTools();
  if (page === 'pitch-deck.html') renderPitch();
  if (page === 'settings.html') renderSettings();
}
init();
