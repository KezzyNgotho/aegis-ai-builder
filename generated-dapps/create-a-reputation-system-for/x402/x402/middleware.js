import { paymentService } from './paymentService.js';

/**
 * Middleware to check premium access before allowing data access
 */
export async function requirePremiumAccess(req: any, res: any, next: any) {
  try {
    const { userAddress, dataId } = req.body;
    
    if (!userAddress || !dataId) {
      return res.status(400).json({ error: 'Missing userAddress or dataId' });
    }

    const hasAccess = await paymentService.checkPremiumAccess(userAddress, dataId);
    
    if (!hasAccess) {
      return res.status(403).json({ 
        error: 'Premium access required',
        paymentRequired: true,
        dataId 
      });
    }

    next();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

/**
 * Middleware to verify payment before processing
 */
export async function verifyPayment(req: any, res: any, next: any) {
  try {
    const { transactionHash, userAddress } = req.body;
    
    if (!transactionHash) {
      return res.status(400).json({ error: 'Transaction hash required' });
    }

    // Verify transaction on blockchain
    // TODO: Implement actual blockchain verification
    req.verifiedPayment = true;
    next();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}