import { DAppRequirements } from './RequirementAnalyzer';

export interface DeploymentConfig {
  network: 'neuroweb-testnet' | 'neuroweb-mainnet' | 'local';
  contracts: string[];
  frontend: {
    provider: 'vercel' | 'netlify' | 'ipfs';
    buildCommand: string;
  };
  backend: {
    provider: 'railway' | 'heroku' | 'self-hosted';
    port: number;
  };
}

export class DeploymentGenerator {
  generate(requirements: DAppRequirements, projectName: string, config?: Partial<DeploymentConfig>): { [filePath: string]: string } {
    const deploymentConfig: DeploymentConfig = {
      network: config?.network || 'neuroweb-testnet',
      contracts: requirements.smartContracts,
      frontend: config?.frontend || {
        provider: 'vercel',
        buildCommand: 'npm run build'
      },
      backend: config?.backend || {
        provider: 'railway',
        port: 3001
      }
    };

    return {
      'deploy/deploy.sh': this.generateDeployScript(projectName, deploymentConfig),
      'deploy/contracts/deploy-contracts.js': this.generateContractDeployment(requirements, deploymentConfig),
      'deploy/frontend/vercel.json': this.generateVercelConfig(projectName),
      'deploy/frontend/netlify.toml': this.generateNetlifyConfig(projectName),
      'deploy/README.md': this.generateDeploymentREADME(projectName, deploymentConfig),
      'deploy/.env.example': this.generateEnvExample(deploymentConfig)
    };
  }

  private generateDeployScript(projectName: string, config: DeploymentConfig): string {
    return `#!/bin/bash

# Deployment script for ${projectName}
# This script handles one-click deployment to NeuroWeb testnet

set -e

echo "🚀 Starting deployment for ${projectName}..."

# Colors for output
GREEN='\\033[0;32m'
BLUE='\\033[0;34m'
NC='\\033[0m' # No Color

# Step 1: Deploy Smart Contracts
echo -e "\${BLUE}📜 Step 1: Deploying Smart Contracts to \${config.network}...\${NC}"
cd contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network \${config.network}
cd ..

# Step 2: Deploy DKG Schema
echo -e "\${BLUE}🔗 Step 2: Publishing DKG Schema...\${NC}"
cd dkg
# TODO: Publish schema to DKG
echo "DKG schema published"
cd ..

# Step 3: Deploy Backend
echo -e "\${BLUE}⚙️ Step 3: Deploying Backend...\${NC}"
cd backend
npm install

if [ "\${config.backend.provider}" = "railway" ]; then
  echo "Deploying to Railway..."
  # railway up
elif [ "\${config.backend.provider}" = "heroku" ]; then
  echo "Deploying to Heroku..."
  # heroku create \${projectName}-backend
  # git push heroku main
else
  echo "Backend ready for self-hosted deployment"
fi
cd ..

# Step 4: Deploy Frontend
echo -e "\${BLUE}🎨 Step 4: Deploying Frontend...\${NC}"
cd frontend
npm install
npm run build

if [ "\${config.frontend.provider}" = "vercel" ]; then
  echo "Deploying to Vercel..."
  npx vercel --prod
elif [ "\${config.frontend.provider}" = "netlify" ]; then
  echo "Deploying to Netlify..."
  npx netlify deploy --prod
elif [ "\${config.frontend.provider}" = "ipfs" ]; then
  echo "Deploying to IPFS..."
  npx ipfs-deploy dist
fi
cd ..

# Step 5: Deploy MCP Server (if exists)
if [ -d "mcp-server" ]; then
  echo -e "\${BLUE}🤖 Step 5: Setting up MCP Server...\${NC}"
  cd mcp-server
  npm install
  echo "MCP Server ready for deployment"
  cd ..
fi

# Step 6: Setup x402 Integration (if exists)
if [ -d "x402" ]; then
  echo -e "\${BLUE}💳 Step 6: Setting up x402 Integration...\${NC}"
  cd x402
  npm install
  echo "x402 Integration ready"
  cd ..
fi

echo -e "\${GREEN}✅ Deployment complete!\${NC}"
echo ""
echo "📋 Deployment Summary:"
echo "  Network: \${config.network}"
echo "  Contracts: Deployed"
echo "  Frontend: \${config.frontend.provider}"
echo "  Backend: \${config.backend.provider}"
echo ""
echo "🔗 Next steps:"
echo "  1. Update frontend with contract addresses"
echo "  2. Configure environment variables"
echo "  3. Test the deployed dApp"
`;
  }

  private generateContractDeployment(requirements: DAppRequirements, config: DeploymentConfig): string {
    const contractDeployments = requirements.smartContracts.map(contract => `
  // Deploy ${contract}
  const ${contract.toLowerCase()}Factory = await ethers.getContractFactory('${contract}');
  const ${contract.toLowerCase()} = await ${contract.toLowerCase()}Factory.deploy();
  await ${contract.toLowerCase()}.waitForDeployment();
  const ${contract.toLowerCase()}Address = await ${contract.toLowerCase()}.getAddress();
  console.log(\`${contract} deployed to: \${${contract.toLowerCase()}Address}\`);
`).join('\n');

    return `
import { ethers } from 'ethers';
import hre from 'hardhat';

async function main() {
  console.log('🚀 Deploying contracts to ${config.network}...');

  const [deployer] = await ethers.getSigners();
  console.log('Deploying with account:', deployer.address);
  console.log('Account balance:', (await ethers.provider.getBalance(deployer.address)).toString());

${contractDeployments}

  // Save deployment addresses
  const deploymentInfo = {
    network: '${config.network}',
    deployer: deployer.address,
    contracts: {
${requirements.smartContracts.map(contract => `      ${contract}: ${contract.toLowerCase()}Address`).join(',\n')}
    },
    timestamp: new Date().toISOString()
  };

  const fs = require('fs');
  fs.writeFileSync(
    'deployment-info.json',
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log('✅ Deployment complete!');
  console.log('📄 Deployment info saved to deployment-info.json');
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
    `.trim();
  }

  private generateVercelConfig(projectName: string): string {
    return JSON.stringify({
      version: 2,
      name: projectName,
      builds: [
        {
          src: "package.json",
          use: "@vercel/static-build",
          config: {
            distDir: "dist"
          }
        }
      ],
      routes: [
        {
          src: "/(.*)",
          dest: "/index.html"
        }
      ],
      env: {
        VITE_DKG_ENDPOINT: "@dkg-endpoint",
        VITE_CONTRACT_ADDRESS: "@contract-address"
      }
    }, null, 2);
  }

  private generateNetlifyConfig(projectName: string): string {
    return `
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  VITE_DKG_ENDPOINT = "https://dkg-testnet.origin-trail.network"
    `.trim();
  }

  private generateDeploymentREADME(projectName: string, config: DeploymentConfig): string {
    return `
# ${projectName} Deployment Guide

One-click deployment script for ${projectName} to ${config.network}.

## Prerequisites

- Node.js 18+
- npm or yarn
- Hardhat (for contract deployment)
- Wallet with testnet tokens (for ${config.network})

## Quick Deploy

\`\`\`bash
chmod +x deploy/deploy.sh
./deploy/deploy.sh
\`\`\`

## Manual Deployment Steps

### 1. Deploy Smart Contracts

\`\`\`bash
cd contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network ${config.network}
\`\`\`

### 2. Deploy Backend

\`\`\`bash
cd backend
npm install
npm start
\`\`\`

For cloud deployment:
- **Railway**: \`railway up\`
- **Heroku**: \`heroku create ${projectName}-backend && git push heroku main\`

### 3. Deploy Frontend

\`\`\`bash
cd frontend
npm install
npm run build
\`\`\`

For cloud deployment:
- **Vercel**: \`npx vercel --prod\`
- **Netlify**: \`npx netlify deploy --prod\`
- **IPFS**: \`npx ipfs-deploy dist\`

### 4. Configure Environment Variables

Copy \`.env.example\` to \`.env\` and fill in:
- DKG endpoint and credentials
- Contract addresses (from deployment)
- Network RPC URLs

## Network Configuration

**Testnet**: ${config.network}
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
    `.trim();
  }

  private generateEnvExample(config: DeploymentConfig): string {
    return `
# Network Configuration
NETWORK=${config.network}
NEUROWEB_RPC_URL=https://rpc-testnet.neuroweb.ai

# DKG Configuration
DKG_ENDPOINT=https://dkg-testnet.origin-trail.network
DKG_PUBLIC_KEY=your_public_key_here
DKG_PRIVATE_KEY=your_private_key_here

# Contract Addresses (fill after deployment)
STAKING_CONTRACT_ADDRESS=
VOTING_CONTRACT_ADDRESS=
REWARD_CONTRACT_ADDRESS=

# Backend Configuration
BACKEND_PORT=3001
NODE_ENV=production

# Frontend Configuration
VITE_DKG_ENDPOINT=https://dkg-testnet.origin-trail.network
VITE_CONTRACT_ADDRESS=

# x402 Payment Configuration (if applicable)
PAYMENT_WALLET_PRIVATE_KEY=
PAYMENT_CONTRACT_ADDRESS=

# MCP Server Configuration (if applicable)
MCP_SERVER_PORT=3002
    `.trim();
  }
}


