# make-a-dao-governance-platform Deployment Guide

One-click deployment script for make-a-dao-governance-platform to neuroweb-testnet.

## Prerequisites

- Node.js 18+
- npm or yarn
- Hardhat (for contract deployment)
- Wallet with testnet tokens (for neuroweb-testnet)

## Quick Deploy

```bash
chmod +x deploy/deploy.sh
./deploy/deploy.sh
```

## Manual Deployment Steps

### 1. Deploy Smart Contracts

```bash
cd contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network neuroweb-testnet
```

### 2. Deploy Backend

```bash
cd backend
npm install
npm start
```

For cloud deployment:
- **Railway**: `railway up`
- **Heroku**: `heroku create make-a-dao-governance-platform-backend && git push heroku main`

### 3. Deploy Frontend

```bash
cd frontend
npm install
npm run build
```

For cloud deployment:
- **Vercel**: `npx vercel --prod`
- **Netlify**: `npx netlify deploy --prod`
- **IPFS**: `npx ipfs-deploy dist`

### 4. Configure Environment Variables

Copy `.env.example` to `.env` and fill in:
- DKG endpoint and credentials
- Contract addresses (from deployment)
- Network RPC URLs

## Network Configuration

**Testnet**: neuroweb-testnet
- RPC URL: https://rpc-testnet.neuroweb.ai
- Explorer: https://testnet.neuroweb.ai

## Post-Deployment

1. Update frontend with deployed contract addresses
2. Configure CORS for backend API
3. Test all features
4. Monitor logs for errors

## Troubleshooting

- **Contract deployment fails**: Check wallet balance and network connection
- **Backend won't start**: Verify environment variables
- **Frontend build fails**: Check for TypeScript/import errors
- **DKG connection issues**: Verify credentials and endpoint

## Support

For issues, check:
- Deployment logs
- Network explorer for transactions
- DKG node status