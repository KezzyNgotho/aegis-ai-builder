import { ethers } from 'ethers';
import hre from 'hardhat';

async function main() {
  console.log('🚀 Deploying contracts to neuroweb-testnet...');

  const [deployer] = await ethers.getSigners();
  console.log('Deploying with account:', deployer.address);
  console.log('Account balance:', (await ethers.provider.getBalance(deployer.address)).toString());



  // Save deployment addresses
  const deploymentInfo = {
    network: 'neuroweb-testnet',
    deployer: deployer.address,
    contracts: {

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