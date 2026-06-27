import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

// Types definition matching frontend (simplified for backend)
type TaskStatus = 'PENDING_REVIEW' | 'PENDING_SCHEDULE' | 'IN_PROGRESS' | 'PENDING_INSPECTION' | 'COMPLETED';

interface Task {
  id: string;
  type: string;
  location: string;
  loadRequirement: string;
  expectedDate: string;
  description: string;
  status: TaskStatus;
  applicantName: string;
  assignedForeman?: string;
  photos?: string[];
  createdAt: string;
  qrCodeId?: string;
  workersCount?: number;
  timeSlot?: 'MORNING' | 'AFTERNOON';
}

// In-memory store (Replace with DB for production)
let tasks: Task[] = [
  {
    id: 'TSK-1001',
    type: '搭设',
    location: '1号乙烯装置区-A轴线',
    loadRequirement: '重型',
    expectedDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    description: '检修换热器需要搭设承重脚手架，高度约8米。',
    status: 'PENDING_REVIEW',
    applicantName: '张建国 (设备部)',
    createdAt: new Date().toISOString(),
    workersCount: 4,
    timeSlot: 'MORNING',
  },
  {
    id: 'TSK-1002',
    type: '拆除',
    location: '2号常减压-反应器顶',
    loadRequirement: '轻型',
    expectedDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday (Delayed)
    description: '保温作业已完成，请求拆除。',
    status: 'PENDING_SCHEDULE',
    applicantName: '李强 (防腐班)',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    workersCount: 2,
    timeSlot: 'AFTERNOON',
  },
  {
    id: 'TSK-1003',
    type: '搭设',
    location: '3号脱硫塔-西侧',
    loadRequirement: '中型',
    expectedDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    description: '法兰泄漏修复，需要作业平台。',
    status: 'COMPLETED',
    applicantName: '王五 (维修部)',
    assignedForeman: '刘师傅班组',
    photos: ['https://images.unsplash.com/photo-1541888081622-c439169a9b9a?w=500&q=80', 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500&q=80'],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    workersCount: 3,
    timeSlot: 'MORNING',
  }
];

// SSE Clients
const clients = new Set<express.Response>();

function broadcastEvent(type: string, data: any) {
  const message = `event: ${type}\ndata: ${JSON.stringify(data)}\n\n`;
  clients.forEach(client => client.write(message));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // SSE Endpoint
  app.get('/api/events', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();
    clients.add(res);
    req.on('close', () => clients.delete(res));
  });

  // API Routes
  app.get('/api/tasks', (req, res) => {
    res.json(tasks);
  });

  app.post('/api/tasks', (req, res) => {
    const taskData = req.body;
    const newTask: Task = {
      ...taskData,
      id: `TSK-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'PENDING_REVIEW',
    };
    tasks = [newTask, ...tasks];
    broadcastEvent('TASK_CREATED', newTask);
    res.status(201).json(newTask);
  });

  app.patch('/api/tasks/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    let updatedTask: Task | null = null;
    tasks = tasks.map(t => {
      if (t.id === id) {
        updatedTask = { ...t, status };
        return updatedTask;
      }
      return t;
    });
    if (updatedTask) broadcastEvent('TASK_UPDATED', updatedTask);
    res.json({ success: true });
  });

  app.patch('/api/tasks/:id/foreman', (req, res) => {
    const { id } = req.params;
    const { foreman } = req.body;
    let updatedTask: Task | null = null;
    tasks = tasks.map(t => {
      if (t.id === id) {
        updatedTask = { ...t, status: 'IN_PROGRESS', assignedForeman: foreman };
        return updatedTask;
      }
      return t;
    });
    if (updatedTask) broadcastEvent('TASK_UPDATED', updatedTask);
    res.json({ success: true });
  });

  app.patch('/api/tasks/:id/inspection', (req, res) => {
    const { id } = req.params;
    const { photos } = req.body;
    let updatedTask: Task | null = null;
    tasks = tasks.map(t => {
      if (t.id === id) {
        updatedTask = { ...t, status: 'PENDING_INSPECTION', photos };
        return updatedTask;
      }
      return t;
    });
    if (updatedTask) broadcastEvent('TASK_UPDATED', updatedTask);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
