import cors from 'cors';
import express from 'express';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { v4 as uuid } from 'uuid';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = join(__dirname, 'data', 'tasks.json');
const PORT = process.env.PORT ?? 3001;

const app = express();

app.use(cors());
app.use(express.json());

const DEMO_USER = {
  email: 'admin@skillflow.dev',
  password: 'admin123',
};

function readTasks() {
  const raw = readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeTasks(tasks) {
  writeFileSync(DATA_PATH, JSON.stringify(tasks, null, 2));
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body ?? {};

  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    return res.json({
      token: 'demo-jwt-token',
      user: {
        id: 1,
        name: 'Admin Demo',
        email: DEMO_USER.email,
        role: 'admin',
      },
    });
  }

  return res.status(401).json({ message: 'Invalid credentials' });
});

app.get('/api/tasks', (_req, res) => {
  res.json(readTasks());
});

app.post('/api/tasks', (req, res) => {
  const { title, description, status, priority, assigneeId } = req.body ?? {};

  if (!title || !description) {
    return res.status(400).json({ message: 'Title and description are required' });
  }

  const now = new Date().toISOString();
  const task = {
    id: uuid(),
    title,
    description,
    status: status ?? 'pending',
    priority: priority ?? 'medium',
    assigneeId: assigneeId ?? null,
    createdAt: now,
    updatedAt: now,
  };

  const tasks = readTasks();
  tasks.unshift(task);
  writeTasks(tasks);

  res.status(201).json(task);
});

app.patch('/api/tasks/:id', (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex((task) => task.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const updated = {
    ...tasks[index],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };

  tasks[index] = updated;
  writeTasks(tasks);

  res.json(updated);
});

app.delete('/api/tasks/:id', (req, res) => {
  const tasks = readTasks();
  const filtered = tasks.filter((task) => task.id !== req.params.id);

  if (filtered.length === tasks.length) {
    return res.status(404).json({ message: 'Task not found' });
  }

  writeTasks(filtered);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});
