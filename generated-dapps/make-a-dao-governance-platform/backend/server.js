import express from 'express';
import cors from 'cors';
import { dkgService } from './services/dkgService.js';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'make-a-dao-governance-platform Backend is running' });
});

// DKG routes

app.get('/api/proposals', async (req, res) => {
  try {
    const proposals = await dkgService.getProposals();
    res.json(proposals);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch proposals' });
  }
});

app.post('/api/proposals', async (req, res) => {
  try {
    const result = await dkgService.createProposal(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create proposal' });
  }
});


app.get('/api/tokens', async (req, res) => {
  try {
    const tokens = await dkgService.getTokens();
    res.json(tokens);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tokens' });
  }
});

app.post('/api/tokens', async (req, res) => {
  try {
    const result = await dkgService.createToken(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create token' });
  }
});


app.get('/api/daos', async (req, res) => {
  try {
    const daos = await dkgService.getDaos();
    res.json(daos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch daos' });
  }
});

app.post('/api/daos', async (req, res) => {
  try {
    const result = await dkgService.createDao(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create dao' });
  }
});


app.listen(port, () => {
  console.log('🚀 Backend server running on port', port);
});