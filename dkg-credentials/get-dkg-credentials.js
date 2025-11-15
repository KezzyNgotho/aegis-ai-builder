const { ethers } = require('ethers');
const { execSync } = require('child_process');
const fs = require('fs');
const readline = require('readline');

class DKGCredentialSetup {
  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  async setup() {
    console.log('🛡️  Aegis AI Builder - DKG Credential Setup\n');
    
    // Check if Docker is available
    if (!this.checkDocker()) {
      await this.setupWithoutDocker();
    } else {
      await this.setupWithDocker();
    }
  }

  checkDocker() {
    try {
      execSync('docker --version', { stdio: 'pipe' });
      return true;
    } catch (error) {
      return false;
    }
  }

  async setupWithoutDocker() {
    console.log('❌ Docker not found. Using wallet-based setup...\n');
    
    // Create a wallet for DKG
    const wallet = ethers.Wallet.createRandom();
    
    console.log('📬 Created new wallet for DKG:');
    console.log('   Address:', wallet.address);
    console.log('   Private Key:', wallet.privateKey);
    
    console.log('\n💰 Please get testnet TRAC for this address:');
    console.log('   👉 https://testnet.origin-trail.network/faucet');
    console.log('   👉 Enter this address:', wallet.address);
    
    await this.waitForConfirmation();
    
    console.log('\n🚀 Setting up DKG client configuration...');
    
    // For hackathon, we can use the DKG client directly
    const envContent = `# DKG Testnet Configuration (No Node Required for Basic Usage)
PRIVATE_KEY=${wallet.privateKey}
NEUROWEB_RPC_URL=https://rpc-testnet.origin-trail.network
DKG_ENDPOINT=https://dkg-testnet.origin-trail.network

# Note: For full DKG publishing capabilities, you need to run a DKG node.
# During hackathon demo, we'll use mock mode for DKG operations.
# Join OriginTrail Discord for node setup help: https://discord.gg/origintrail
`;

    fs.writeFileSync('../.env', envContent);
    console.log('✅ Created .env file in project root');
    console.log('📁 Location: C:\\Users\\kezie\\Desktop\\AI\\aegis-ai-builder\\.env');
    
    this.showNextSteps(false);
  }

  async setupWithDocker() {
    console.log('✅ Docker is available! Setting up DKG node...\n');
    
    const useDocker = await this.question('Set up full DKG node with Docker? (y/n): ');
    
    if (useDocker.toLowerCase() === 'y') {
      await this.setupDKGNode();
    } else {
      await this.setupWithoutDocker();
    }
  }

  async setupDKGNode() {
    console.log('\n🐳 Setting up DKG Node with Docker...');
    
    // Create wallet for node
    const wallet = ethers.Wallet.createRandom();
    
    console.log('📬 Node wallet created:');
    console.log('   Address:', wallet.address);
    console.log('   Private Key:', wallet.privateKey);
    
    console.log('\n💰 Please get testnet TRAC for node address:');
    console.log('   👉 https://testnet.origin-trail.network/faucet');
    console.log('   👉 Enter this address:', wallet.address);
    
    await this.waitForConfirmation();
    
    // Create docker-compose.yml
    const dockerCompose = `version: '3.8'

services:
  dkg-node:
    image: origintrail/ot-node:latest
    container_name: aegis-dkg-node
    ports:
      - "8900:8900"
      - "5278:5278"
    environment:
      - NODE_ENV=testnet
      - OPERATOR_WALLET_PRIVATE_KEY=${wallet.privateKey}
      - BLOCKCHAIN=otp
      - OTP_RPC_URL=https://rpc-testnet.origin-trail.network
      - NODE_WALLET=${wallet.address}
      - LOG_LEVEL=debug
    volumes:
      - ./data:/app/data
    restart: unless-stopped
`;

    fs.writeFileSync('docker-compose.yml', dockerCompose);
    console.log('✅ Created docker-compose.yml');
    
    console.log('\n🚀 Starting DKG node...');
    try {
      execSync('docker-compose up -d', { stdio: 'inherit' });
      console.log('✅ DKG node started!');
      
      console.log('\n📋 Checking node status...');
      setTimeout(() => {
        try {
          const logs = execSync('docker logs aegis-dkg-node --tail 50', { encoding: 'utf8' });
          console.log('🔍 Node logs:', logs);
        } catch (e) {
          console.log('ℹ️  Check logs with: docker logs aegis-dkg-node -f');
        }
      }, 5000);
      
    } catch (error) {
      console.log('❌ Docker setup failed, using fallback method...');
      await this.setupWithoutDocker();
      return;
    }
    
    const envContent = `# DKG Node Configuration
DKG_NODE_ENDPOINT=http://localhost:8900
PRIVATE_KEY=${wallet.privateKey}
NEUROWEB_RPC_URL=https://rpc-testnet.origin-trail.network
DKG_ENDPOINT=https://dkg-testnet.origin-trail.network

# Your DKG node is running at http://localhost:8900
# Check status: docker logs aegis-dkg-node -f
`;

    fs.writeFileSync('../.env', envContent);
    console.log('✅ Created .env file with node configuration');
    
    this.showNextSteps(true);
  }

  showNextSteps(usingDocker) {
    console.log('\n🎯 NEXT STEPS:');
    console.log('1. Your .env file is ready at: C:\\Users\\kezie\\Desktop\\AI\\aegis-ai-builder\\.env');
    console.log('2. Go back to your project: cd ..');
    
    if (usingDocker) {
      console.log('3. Your DKG node is running in Docker');
      console.log('4. Check node status: docker logs aegis-dkg-node -f');
      console.log('5. Look for "Node identity" in logs to get your DKG ID');
    } else {
      console.log('3. For hackathon demo, we\'ll use mock DKG mode');
      console.log('4. Join OriginTrail Discord for full node help: https://discord.gg/origintrail');
    }
    
    console.log('\n🔧 Test your setup:');
    console.log('   cd generated-dapps/your-project');
    console.log('   npm install');
    console.log('   npm run deploy:testnet');
  }

  async waitForConfirmation() {
    await new Promise(resolve => {
      this.rl.question('\n⏳ Press Enter after getting testnet TRAC...', resolve);
    });
  }

  question(prompt) {
    return new Promise(resolve => {
      this.rl.question(prompt, resolve);
    });
  }
}

// Run setup
new DKGCredentialSetup().setup().catch(console.error).finally(() => {
  process.exit(0);
});