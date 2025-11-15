# create-a-reputation-system-for x402 Integration

x402 payment integration for premium features and data access in the create-a-reputation-system-for dApp.

## Available Payment Flows

### reward_distribution
Distribute rewards to users based on contributions

**Type:** reward
**Currency:** TRAC


## Setup

```bash
cd x402
npm install
```

## Configuration

Set environment variables in `.env`:

```
NEUROWEB_RPC_URL=https://rpc-testnet.neuroweb.ai
PAYMENT_WALLET_PRIVATE_KEY=your_private_key_here
PAYMENT_CONTRACT_ADDRESS=0x...
```

## API Endpoints

- `POST /api/x402/reward` - Distribute rewards

- `GET /api/x402/access/:userAddress/:dataId` - Check premium access status
- `GET /api/x402/history/:userAddress` - Get payment history

## Usage Example

```javascript
import { paymentService } from './paymentService.js';

// Process premium access payment
const result = await paymentService.processPremiumAccess(
  '0x1234...',
  '10.0', // TRAC amount
  'article-123'
);
```

## Integration with Frontend

The frontend should:
1. Request payment from user
2. Get transaction hash from wallet
3. Send transaction hash to backend
4. Backend verifies payment and grants access
5. Frontend receives access token/status