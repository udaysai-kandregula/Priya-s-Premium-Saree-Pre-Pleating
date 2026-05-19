import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3001;
const dataFile = path.join(__dirname, 'visitors.json');

app.use(cors());
app.use(express.json());

const readData = () => {
  if (!fs.existsSync(dataFile)) {
    return { grandTotal: 0, visitors: [] };
  }
  try {
    const data = fs.readFileSync(dataFile, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return { grandTotal: 0, visitors: [] };
  }
};

const writeData = (data) => {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
};

// Initialize file if not exists
if (!fs.existsSync(dataFile)) {
  writeData({ grandTotal: 0, visitors: [] });
}

// Endpoint to record a visit
app.post('/api/visit', (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  const data = readData();
  data.grandTotal += 1;

  const existingVisitor = data.visitors.find(v => v.name.toLowerCase() === name.toLowerCase());

  if (existingVisitor) {
    existingVisitor.count += 1;
    existingVisitor.lastVisit = new Date().toISOString();
  } else {
    data.visitors.push({
      name,
      count: 1,
      lastVisit: new Date().toISOString()
    });
  }

  writeData(data);
  res.json({ success: true, grandTotal: data.grandTotal });
});

// Endpoint to get all visitors for the dashboard
app.get('/api/visitors', (req, res) => {
  const authHeader = req.headers['authorization'];
  // Very simple hardcoded password protection
  if (authHeader !== 'Bearer priya@2025') {
    return res.status(401).json({ error: 'Unauthorized access' });
  }

  const data = readData();
  res.json(data);
});

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
