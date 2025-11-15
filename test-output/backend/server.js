import express from 'express';
import cors from 'cors';
import { dkgService } from './services/dkgService.js';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'NewsVerificationApp Backend is running' });
});

// DKG routes

app.get('/api/users', async (req, res) => {
  try {
    const users = await dkgService.getUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const result = await dkgService.createUser(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user' });
  }
});


app.get('/api/articles', async (req, res) => {
  try {
    const articles = await dkgService.getArticles();
    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

app.post('/api/articles', async (req, res) => {
  try {
    const result = await dkgService.createArticle(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create article' });
  }
});


app.get('/api/news', async (req, res) => {
  try {
    const news = await dkgService.getNews();
    res.json(news);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

app.post('/api/news', async (req, res) => {
  try {
    const result = await dkgService.createNew(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create new' });
  }
});


app.get('/api/votes', async (req, res) => {
  try {
    const votes = await dkgService.getVotes();
    res.json(votes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch votes' });
  }
});

app.post('/api/votes', async (req, res) => {
  try {
    const result = await dkgService.createVote(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create vote' });
  }
});


app.listen(port, () => {
  console.log('🚀 Backend server running on port', port);
});