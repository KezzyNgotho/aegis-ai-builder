import express from 'express';
import cors from 'cors';
import { dkgService } from './services/dkgService.js';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'hey-imrove-the-ui Backend is running' });
});

// DKG routes


app.listen(port, () => {
  console.log('🚀 Backend server running on port', port);
});