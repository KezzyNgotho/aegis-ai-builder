import express from 'express';
import { paymentService } from './paymentService.js';
import { requirePremiumAccess, verifyPayment } from './middleware.js';

export function setupX402Routes(app: express.Application) {

  // Reward distribution
  app.post('/api/x402/reward', async (req, res) => {
    try {
      const { recipientAddress, amount, reason } = req.body;
      const result = await paymentService.distributeReward(recipientAddress, amount, reason);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Check premium access status
  app.get('/api/x402/access/:userAddress/:dataId', async (req, res) => {
    try {
      const { userAddress, dataId } = req.params;
      const hasAccess = await paymentService.checkPremiumAccess(userAddress, dataId);
      res.json({ hasAccess, userAddress, dataId });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get payment history
  app.get('/api/x402/history/:userAddress', async (req, res) => {
    try {
      const { userAddress } = req.params;
      const history = await paymentService.getPaymentHistory(userAddress);
      res.json({ history, userAddress });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
}