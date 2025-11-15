import express from 'express';
import cors from 'cors';
import { dkgService } from './services/dkgService.js';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'create-a-reputation-system-for Backend is running' });
});

// DKG routes

app.get('/api/contents', async (req, res) => {
  try {
    const contents = await dkgService.getContents();
    res.json(contents);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contents' });
  }
});

app.post('/api/contents', async (req, res) => {
  try {
    const result = await dkgService.createContent(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create content' });
  }
});


app.get('/api/reputations', async (req, res) => {
  try {
    const reputations = await dkgService.getReputations();
    res.json(reputations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reputations' });
  }
});

app.post('/api/reputations', async (req, res) => {
  try {
    const result = await dkgService.createReputation(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create reputation' });
  }
});


app.listen(port, () => {
  console.log('🚀 Backend server running on port', port);
});