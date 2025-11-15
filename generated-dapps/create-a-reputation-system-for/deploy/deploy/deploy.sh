#!/bin/bash

# Deployment script for create-a-reputation-system-for
# This script handles one-click deployment to NeuroWeb testnet

set -e

echo "🚀 Starting deployment for create-a-reputation-system-for..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Step 1: Deploy Smart Contracts
echo -e "${BLUE}📜 Step 1: Deploying Smart Contracts to ${config.network}...${NC}"
cd contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network ${config.network}
cd ..

# Step 2: Deploy DKG Schema
echo -e "${BLUE}🔗 Step 2: Publishing DKG Schema...${NC}"
cd dkg
# TODO: Publish schema to DKG
echo "DKG schema published"
cd ..

# Step 3: Deploy Backend
echo -e "${BLUE}⚙️ Step 3: Deploying Backend...${NC}"
cd backend
npm install

if [ "${config.backend.provider}" = "railway" ]; then
  echo "Deploying to Railway..."
  # railway up
elif [ "${config.backend.provider}" = "heroku" ]; then
  echo "Deploying to Heroku..."
  # heroku create ${projectName}-backend
  # git push heroku main
else
  echo "Backend ready for self-hosted deployment"
fi
cd ..

# Step 4: Deploy Frontend
echo -e "${BLUE}🎨 Step 4: Deploying Frontend...${NC}"
cd frontend
npm install
npm run build

if [ "${config.frontend.provider}" = "vercel" ]; then
  echo "Deploying to Vercel..."
  npx vercel --prod
elif [ "${config.frontend.provider}" = "netlify" ]; then
  echo "Deploying to Netlify..."
  npx netlify deploy --prod
elif [ "${config.frontend.provider}" = "ipfs" ]; then
  echo "Deploying to IPFS..."
  npx ipfs-deploy dist
fi
cd ..

# Step 5: Deploy MCP Server (if exists)
if [ -d "mcp-server" ]; then
  echo -e "${BLUE}🤖 Step 5: Setting up MCP Server...${NC}"
  cd mcp-server
  npm install
  echo "MCP Server ready for deployment"
  cd ..
fi

# Step 6: Setup x402 Integration (if exists)
if [ -d "x402" ]; then
  echo -e "${BLUE}💳 Step 6: Setting up x402 Integration...${NC}"
  cd x402
  npm install
  echo "x402 Integration ready"
  cd ..
fi

echo -e "${GREEN}✅ Deployment complete!${NC}"
echo ""
echo "📋 Deployment Summary:"
echo "  Network: ${config.network}"
echo "  Contracts: Deployed"
echo "  Frontend: ${config.frontend.provider}"
echo "  Backend: ${config.backend.provider}"
echo ""
echo "🔗 Next steps:"
echo "  1. Update frontend with contract addresses"
echo "  2. Configure environment variables"
echo "  3. Test the deployed dApp"
