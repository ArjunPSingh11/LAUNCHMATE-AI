const fs = require('fs');
const path = require('path');

const memoryPath = path.join(__dirname, 'memory.json');

function ensureMemory() {
  if (!fs.existsSync(memoryPath)) {
    fs.writeFileSync(memoryPath, JSON.stringify({ projects: [] }, null, 2));
  }
}

function readMemory() {
  ensureMemory();
  try {
    const raw = fs.readFileSync(memoryPath, 'utf-8');
    return JSON.parse(raw || '{"projects":[]}');
  } catch (error) {
    return { projects: [] };
  }
}

function writeMemory(data) {
  fs.writeFileSync(memoryPath, JSON.stringify(data, null, 2));
}

function addProject(project) {
  const memory = readMemory();
  memory.projects.unshift(project);
  writeMemory(memory);
  return project;
}

function deleteProject(id) {
  const memory = readMemory();
  memory.projects = memory.projects.filter((project) => project.id !== id);
  writeMemory(memory);
  return memory;
}

function clearMemory() {
  const empty = { projects: [] };
  writeMemory(empty);
  return empty;
}

module.exports = { readMemory, addProject, deleteProject, clearMemory };
