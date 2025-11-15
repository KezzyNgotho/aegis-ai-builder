"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.X402IntegrationGenerator = void 0;
class X402IntegrationGenerator {
    generate(requirements, projectName, x402Flows) {
        const flows = this.generateX402Flows(requirements, x402Flows);
        return {
            'x402/package.json': this.generatePackageJson(projectName),
            'x402/paymentService.js': this.generatePaymentService(flows),
            'x402/middleware.js': this.generateMiddleware(flows),
            'x402/routes.js': this.generateRoutes(flows),
            'x402/README.md': this.generateREADME(projectName, flows)
        };
    }
    generateX402Flows(requirements, x402Flows) {
        const flows = [];
        if (x402Flows.includes('premium_data_access')) {
            flows.push({
                name: 'premium_data_access',
                description: 'Payment gateway for accessing premium data and features',
                paymentType: 'premium_access',
                currency: 'TRAC'
            });
        }
        if (x402Flows.includes('subscription_payment')) {
            flows.push({
                name: 'subscription_payment',
                description: 'Recurring subscription payments for premium features',
                paymentType: 'subscription',
                currency: 'TRAC'
            });
        }
        if (x402Flows.includes('reward_distribution')) {
            flows.push({
                name: 'reward_distribution',
                description: 'Distribute rewards to users based on contributions',
                paymentType: 'reward',
                currency: 'TRAC'
            });
        }
        if (x402Flows.includes('staking_payment')) {
            flows.push({
                name: 'staking_payment',
                description: 'Handle staking payments and deposits',
                paymentType: 'staking',
                currency: 'TRAC'
            });
        }
        return flows;
    }
    generatePackageJson(projectName) {
        return JSON.stringify({
            name: `${projectName}-x402`,
            version: "1.0.0",
            description: "x402 payment integration for premium features",
            type: "module",
            main: "paymentService.js",
            scripts: {
                "test": "node test.js"
            },
            dependencies: {
                "ethers": "^6.15.0",
                "express": "^4.18.0",
                "dotenv": "^16.0.0"
            }
        }, null, 2);
    }
    generatePaymentService(flows) {
        return `
import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

/**
 * x402 Payment Service
 * Handles payment flows for premium data access and subscriptions
 */
export class X402PaymentService {
  private provider: ethers.Provider;
  private wallet: ethers.Wallet;
  private paymentContract: ethers.Contract | null = null;

  constructor() {
    // Initialize provider (NeuroWeb testnet)
    this.provider = new ethers.JsonRpcProvider(
      process.env.NEUROWEB_RPC_URL || 'https://rpc-testnet.neuroweb.ai'
    );

    // Initialize wallet if private key is provided
    if (process.env.PAYMENT_WALLET_PRIVATE_KEY) {
      this.wallet = new ethers.Wallet(
        process.env.PAYMENT_WALLET_PRIVATE_KEY,
        this.provider
      );
    }
  }

  /**
   * Process premium data access payment
   */
  async processPremiumAccess(userAddress: string, amount: string, dataId: string): Promise<any> {
    try {
      // Verify payment transaction
      const paymentTx = await this.verifyPayment(userAddress, amount, 'premium_access', dataId);
      
      if (!paymentTx) {
        throw new Error('Payment verification failed');
      }

      // Grant access to premium data
      return {
        success: true,
        transactionHash: paymentTx.hash,
        dataId,
        accessGranted: true,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
      };
    } catch (error: any) {
      throw new Error(\`Premium access payment failed: \${error.message}\`);
    }
  }

  /**
   * Process subscription payment
   */
  async processSubscription(userAddress: string, planId: string, amount: string): Promise<any> {
    try {
      // Verify recurring payment
      const paymentTx = await this.verifyPayment(userAddress, amount, 'subscription', planId);
      
      return {
        success: true,
        transactionHash: paymentTx.hash,
        planId,
        subscriptionActive: true,
        nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days
      };
    } catch (error: any) {
      throw new Error(\`Subscription payment failed: \${error.message}\`);
    }
  }

  /**
   * Distribute rewards to users
   */
  async distributeReward(recipientAddress: string, amount: string, reason: string): Promise<any> {
    try {
      if (!this.wallet) {
        throw new Error('Payment wallet not configured');
      }

      // Send TRAC tokens as reward
      const tx = await this.wallet.sendTransaction({
        to: recipientAddress,
        value: ethers.parseEther(amount)
      });

      await tx.wait();

      return {
        success: true,
        transactionHash: tx.hash,
        recipient: recipientAddress,
        amount,
        reason
      };
    } catch (error: any) {
      throw new Error(\`Reward distribution failed: \${error.message}\`);
    }
  }

  /**
   * Process staking payment
   */
  async processStaking(userAddress: string, amount: string, stakeId: string): Promise<any> {
    try {
      // Verify staking transaction
      const stakeTx = await this.verifyPayment(userAddress, amount, 'staking', stakeId);
      
      return {
        success: true,
        transactionHash: stakeTx.hash,
        stakeId,
        amount,
        staked: true,
        unlockDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days lock
      };
    } catch (error: any) {
      throw new Error(\`Staking payment failed: \${error.message}\`);
    }
  }

  /**
   * Verify payment transaction on blockchain
   */
  private async verifyPayment(
    userAddress: string,
    amount: string,
    paymentType: string,
    referenceId: string
  ): Promise<any> {
    // In production, this would verify an actual on-chain transaction
    // For now, return a mock transaction
    return {
      hash: \`0x\${Math.random().toString(16).substr(2, 64)}\`,
      from: userAddress,
      to: process.env.PAYMENT_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000',
      value: ethers.parseEther(amount),
      paymentType,
      referenceId
    };
  }

  /**
   * Check if user has active premium access
   */
  async checkPremiumAccess(userAddress: string, dataId: string): Promise<boolean> {
    // TODO: Query blockchain or database for access status
    return false;
  }

  /**
   * Get payment history for a user
   */
  async getPaymentHistory(userAddress: string): Promise<any[]> {
    // TODO: Query blockchain for transaction history
    return [];
  }
}

export const paymentService = new X402PaymentService();
    `.trim();
    }
    generateMiddleware(flows) {
        return `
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
    `.trim();
    }
    generateRoutes(flows) {
        const routeHandlers = flows.map(flow => {
            switch (flow.paymentType) {
                case 'premium_access':
                    return `
  // Premium data access payment
  app.post('/api/x402/premium-access', verifyPayment, async (req, res) => {
    try {
      const { userAddress, amount, dataId } = req.body;
      const result = await paymentService.processPremiumAccess(userAddress, amount, dataId);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });`;
                case 'subscription':
                    return `
  // Subscription payment
  app.post('/api/x402/subscription', verifyPayment, async (req, res) => {
    try {
      const { userAddress, planId, amount } = req.body;
      const result = await paymentService.processSubscription(userAddress, planId, amount);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });`;
                case 'reward':
                    return `
  // Reward distribution
  app.post('/api/x402/reward', async (req, res) => {
    try {
      const { recipientAddress, amount, reason } = req.body;
      const result = await paymentService.distributeReward(recipientAddress, amount, reason);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });`;
                case 'staking':
                    return `
  // Staking payment
  app.post('/api/x402/staking', verifyPayment, async (req, res) => {
    try {
      const { userAddress, amount, stakeId } = req.body;
      const result = await paymentService.processStaking(userAddress, amount, stakeId);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });`;
                default:
                    return '';
            }
        }).join('\n');
        return `
import express from 'express';
import { paymentService } from './paymentService.js';
import { requirePremiumAccess, verifyPayment } from './middleware.js';

export function setupX402Routes(app: express.Application) {
${routeHandlers}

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
    `.trim();
    }
    generateREADME(projectName, flows) {
        return `
# ${projectName} x402 Integration

x402 payment integration for premium features and data access in the ${projectName} dApp.

## Available Payment Flows

${flows.map(flow => `### ${flow.name}
${flow.description}

**Type:** ${flow.paymentType}
**Currency:** ${flow.currency}
`).join('\n')}

## Setup

\`\`\`bash
cd x402
npm install
\`\`\`

## Configuration

Set environment variables in \`.env\`:

\`\`\`
NEUROWEB_RPC_URL=https://rpc-testnet.neuroweb.ai
PAYMENT_WALLET_PRIVATE_KEY=your_private_key_here
PAYMENT_CONTRACT_ADDRESS=0x...
\`\`\`

## API Endpoints

${flows.map(flow => {
            switch (flow.paymentType) {
                case 'premium_access':
                    return `- \`POST /api/x402/premium-access\` - Process premium data access payment`;
                case 'subscription':
                    return `- \`POST /api/x402/subscription\` - Process subscription payment`;
                case 'reward':
                    return `- \`POST /api/x402/reward\` - Distribute rewards`;
                case 'staking':
                    return `- \`POST /api/x402/staking\` - Process staking payment`;
                default:
                    return '';
            }
        }).filter(Boolean).join('\n')}

- \`GET /api/x402/access/:userAddress/:dataId\` - Check premium access status
- \`GET /api/x402/history/:userAddress\` - Get payment history

## Usage Example

\`\`\`javascript
import { paymentService } from './paymentService.js';

// Process premium access payment
const result = await paymentService.processPremiumAccess(
  '0x1234...',
  '10.0', // TRAC amount
  'article-123'
);
\`\`\`

## Integration with Frontend

The frontend should:
1. Request payment from user
2. Get transaction hash from wallet
3. Send transaction hash to backend
4. Backend verifies payment and grants access
5. Frontend receives access token/status
    `.trim();
    }
}
exports.X402IntegrationGenerator = X402IntegrationGenerator;
