import { DAppRequirements, DataModel } from './RequirementAnalyzer';
import { MCPServerGenerator } from './MCPServerGenerator';
import { X402IntegrationGenerator } from './X402IntegrationGenerator';
import { DeploymentGenerator } from './DeploymentGenerator';
import { ParsedSpecification } from './SpecificationParser';

export interface GeneratedCode {
  frontend: { [filePath: string]: string };
  backend: { [filePath: string]: string };
  contracts: { [filePath: string]: string };
  dkg: { [filePath: string]: string };
  mcp?: { [filePath: string]: string };
  x402?: { [filePath: string]: string };
  deployment?: { [filePath: string]: string };
  config: { [filePath: string]: string };
}

export class CodeGenerator {
  private mcpGenerator: MCPServerGenerator;
  private x402Generator: X402IntegrationGenerator;
  private deploymentGenerator: DeploymentGenerator;

  constructor() {
    this.mcpGenerator = new MCPServerGenerator();
    this.x402Generator = new X402IntegrationGenerator();
    this.deploymentGenerator = new DeploymentGenerator();
  }

  generate(requirements: DAppRequirements, projectName: string, specification?: ParsedSpecification): GeneratedCode {
    console.log(`🚀 Generating code for: ${projectName}`);
    
    const code: GeneratedCode = {
      frontend: this.generateFrontend(requirements, projectName),
      backend: this.generateBackend(requirements, projectName),
      contracts: this.generateContracts(requirements, projectName),
      dkg: this.generateDKGIntegration(requirements, projectName),
      config: this.generateConfig(requirements, projectName)
    };

    // Generate MCP server if MCP tools are needed
    if (specification?.mcpTools && specification.mcpTools.length > 0) {
      console.log('🤖 Generating MCP server...');
      code.mcp = this.mcpGenerator.generate(requirements, projectName);
    }

    // Generate x402 integration if payment flows are needed
    if (specification?.x402Flows && specification.x402Flows.length > 0) {
      console.log('💳 Generating x402 integration...');
      code.x402 = this.x402Generator.generate(requirements, projectName, specification.x402Flows);
    }

    // Always generate deployment scripts
    console.log('🚀 Generating deployment scripts...');
    code.deployment = this.deploymentGenerator.generate(requirements, projectName);
    
    return code;
  }

  private generateFrontend(requirements: DAppRequirements, projectName: string): { [filePath: string]: string } {
    const files: { [filePath: string]: string } = {};

    // Generate package.json
    files['package.json'] = this.generateFrontendPackageJson(requirements, projectName);
    
    // Generate Vite config
    files['vite.config.js'] = this.generateViteConfig();
    
    // Generate main App component
    files['src/App.jsx'] = this.generateAppComponent(requirements, projectName);
    
    // Generate main.jsx entry point
    files['src/main.jsx'] = this.generateMainJsx();
    
    // Generate components for each data model
    requirements.dataModels.forEach(model => {
      files[`src/components/${model.name}List.jsx`] = this.generateListComponent(model, requirements);
      files[`src/components/${model.name}Detail.jsx`] = this.generateDetailComponent(model);
      if (!model.name.toLowerCase().includes('user')) {
        files[`src/components/Create${model.name}.jsx`] = this.generateCreateComponent(model, requirements);
      }
    });

    // Generate services
    files['src/services/dkgService.js'] = this.generateDKGService(requirements);
    files['src/services/blockchainService.js'] = this.generateBlockchainService(requirements);

    // Generate specialized components based on business logic
    if (requirements.businessLogic.operations.includes('voting')) {
      files['src/components/VotingInterface.jsx'] = this.generateVotingInterface(requirements);
    }

    if (requirements.businessLogic.operations.includes('staking')) {
      files['src/components/StakingDashboard.jsx'] = this.generateStakingDashboard(requirements);
    }

    // Generate CSS
    files['src/App.css'] = this.generateAppCss();

    return files;
  }

  private generateFrontendPackageJson(requirements: DAppRequirements, projectName: string): string {
    const dependencies: any = {
      "react": "^18.2.0",
      "react-dom": "^18.2.0",
      "ethers": "^6.0.0"
    };

    // Add DKG if needed
    if (requirements.dkgOperations.length > 0) {
      dependencies["dkg.js"] = "^6.1.2";
    }

    return JSON.stringify({
      name: projectName.toLowerCase(),
      version: "1.0.0",
      type: "module",
      scripts: {
        "dev": "vite",
        "build": "vite build",
        "preview": "vite preview"
      },
      dependencies,
      devDependencies: {
        "@vitejs/plugin-react": "^4.0.0",
        "vite": "^4.0.0"
      }
    }, null, 2);
  }

  private generateViteConfig(): string {
    return `
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  }
})
    `.trim();
  }

  private generateMainJsx(): string {
    return `
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
    `.trim();
  }

  private generateAppComponent(requirements: DAppRequirements, projectName: string): string {
    const modelImports = requirements.dataModels.map(model => 
      `import { ${model.name}List } from './components/${model.name}List';`
    ).join('\n');

    const createImports = requirements.dataModels
      .filter(model => !model.name.toLowerCase().includes('user'))
      .map(model => `import { Create${model.name} } from './components/Create${model.name}';`)
      .join('\n');

    const specialImports = [];
    if (requirements.businessLogic.operations.includes('voting')) {
      specialImports.push("import { VotingInterface } from './components/VotingInterface';");
    }
    if (requirements.businessLogic.operations.includes('staking')) {
      specialImports.push("import { StakingDashboard } from './components/StakingDashboard';");
    }

    const navButtons = requirements.dataModels.map(model => 
      `<button onClick={() => setCurrentView('${model.name.toLowerCase()}')}>${model.name}s</button>`
    ).join('\n          ');

    const createButtons = requirements.dataModels
      .filter(model => !model.name.toLowerCase().includes('user'))
      .map(model => `<button onClick={() => setCurrentView('create-${model.name.toLowerCase()}')}>Create ${model.name}</button>`)
      .join('\n          ');

    const viewComponents = requirements.dataModels.map(model => 
      `{currentView === '${model.name.toLowerCase()}' && <${model.name}List />}`
    ).join('\n        ');

    const createComponents = requirements.dataModels
      .filter(model => !model.name.toLowerCase().includes('user'))
      .map(model => `{currentView === 'create-${model.name.toLowerCase()}' && <Create${model.name} />}`)
      .join('\n        ');

    const specialComponents = [];
    if (requirements.businessLogic.operations.includes('voting')) {
      specialComponents.push(`{currentView === 'voting' && <VotingInterface />}`);
    }
    if (requirements.businessLogic.operations.includes('staking')) {
      specialComponents.push(`{currentView === 'staking' && <StakingDashboard />}`);
    }

    return `
import React, { useState } from 'react';
${modelImports}
${createImports}
${specialImports.join('\n')}

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [connected, setConnected] = useState(false);

  const connectWallet = async () => {
    try {
      if (window.ethereum) {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        setConnected(true);
      } else {
        alert('Please install MetaMask!');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>${projectName}</h1>
        <div className="wallet-section">
          {!connected ? (
            <button onClick={connectWallet} className="connect-btn">
              Connect Wallet
            </button>
          ) : (
            <span className="connected">🟢 Connected</span>
          )}
        </div>
        <nav>
          <button onClick={() => setCurrentView('dashboard')}>Dashboard</button>
          ${navButtons}
          ${createButtons}
          ${requirements.businessLogic.operations.includes('voting') ? `<button onClick={() => setCurrentView('voting')}>Voting</button>` : ''}
          ${requirements.businessLogic.operations.includes('staking') ? `<button onClick={() => setCurrentView('staking')}>Staking</button>` : ''}
        </nav>
      </header>
      
      <main className="app-main">
        {!connected ? (
          <div className="connect-prompt">
            <h2>Welcome to ${projectName}</h2>
            <p>Please connect your wallet to get started.</p>
          </div>
        ) : (
          <>
            {currentView === 'dashboard' && (
              <div className="dashboard">
                <h2>Dashboard</h2>
                <div className="dashboard-grid">
                  ${requirements.dataModels.map(model => `<${model.name}List />`).join('\n                  ')}
                </div>
              </div>
            )}
            
            ${viewComponents}
            ${createComponents}
            ${specialComponents.join('\n        ')}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
    `.trim();
  }

  private generateListComponent(model: DataModel, requirements: DAppRequirements): string {
    const displayProperties = model.properties
      .filter(prop => !['id', 'createdAt'].includes(prop.name))
      .map(prop => {
        if (prop.type === 'address') {
          return `<p><strong>${prop.name}:</strong> {${model.name.toLowerCase()}.${prop.name}?.slice(0, 8)}...</p>`;
        }
        return `<p><strong>${prop.name}:</strong> {${model.name.toLowerCase()}.${prop.name}}</p>`;
      })
      .join('\n            ');

    const votingButton = requirements.businessLogic.operations.includes('voting') && model.name !== 'User' && model.name !== 'Vote' ? `
            <button 
              onClick={() => window.location.hash = 'voting'} 
              className="vote-btn"
            >
              Vote on this {model.name}
            </button>
    ` : '';

    return `
import React, { useState, useEffect } from 'react';
import { get${model.name}s } from '../services/dkgService';

export function ${model.name}List() {
  const [${model.name.toLowerCase()}s, set${model.name}s] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await get${model.name}s();
        set${model.name}s(data);
      } catch (err) {
        setError('Failed to load ${model.name.toLowerCase()}s');
        console.error('Error fetching ${model.name.toLowerCase()}s:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading ${model.name}s...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="${model.name.toLowerCase()}-list">
      <h2>${model.name}s</h2>
      <div className="list">
        {${model.name.toLowerCase()}s.length === 0 ? (
          <p>No ${model.name.toLowerCase()}s found.</p>
        ) : (
          ${model.name.toLowerCase()}s.map((${model.name.toLowerCase()}) => (
            <div key={${model.name.toLowerCase()}.id} className="${model.name.toLowerCase()}-item card">
              <h3>${model.name} #{${model.name.toLowerCase()}.id.slice(-6)}</h3>
              ${displayProperties}
              ${votingButton}
              <div className="item-actions">
                <button className="view-btn">View Details</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
    `.trim();
  }

  private generateCreateComponent(model: DataModel, requirements: DAppRequirements): string {
    const formFields = model.properties
      .filter(prop => !['id', 'createdAt'].includes(prop.name))
      .map(prop => {
        let inputType = 'text';
        if (prop.type === 'number') inputType = 'number';
        if (prop.type === 'datetime') inputType = 'datetime-local';
        if (prop.type === 'boolean') inputType = 'checkbox';

        return `
        <div className="form-field">
          <label htmlFor="${prop.name}">${prop.name}:</label>
          <input
            type="${inputType}"
            id="${prop.name}"
            value={formData.${prop.name}}
            onChange={(e) => setFormData({ ...formData, ${prop.name}: e.target.value })}
            ${prop.required ? 'required' : ''}
          />
        </div>`;
      })
      .join('');

    const stakeField = requirements.businessLogic.operations.includes('staking') ? `
        <div className="form-field">
          <label htmlFor="stakeAmount">Stake Amount (TRAC):</label>
          <input
            type="number"
            id="stakeAmount"
            value={formData.stakeAmount}
            onChange={(e) => setFormData({ ...formData, stakeAmount: e.target.value })}
            min="0"
            step="0.1"
          />
        </div>
    ` : '';

    return `
import React, { useState } from 'react';
import { create${model.name} } from '../services/dkgService';

export function Create${model.name}() {
  const [formData, setFormData] = useState({
    ${model.properties
      .filter(prop => !['id', 'createdAt'].includes(prop.name))
      .map(prop => `${prop.name}: ''`)
      .join(',\n    ')}
    ${requirements.businessLogic.operations.includes('staking') ? ', stakeAmount: 0' : ''}
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await create${model.name}(formData);
      setMessage('✅ ${model.name} created successfully!');
      setFormData({
        ${model.properties
          .filter(prop => !['id', 'createdAt'].includes(prop.name))
          .map(prop => `${prop.name}: ''`)
          .join(',\n        ')}
        ${requirements.businessLogic.operations.includes('staking') ? ', stakeAmount: 0' : ''}
      });
    } catch (error) {
      setMessage('❌ Failed to create ${model.name.toLowerCase()}');
      console.error('Error creating ${model.name.toLowerCase()}:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-${model.name.toLowerCase()}">
      <h2>Create New ${model.name}</h2>
      <form onSubmit={handleSubmit} className="create-form">
        ${formFields}
        ${stakeField}
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating...' : 'Create ${model.name}'}
        </button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}
    `.trim();
  }

  private generateDKGService(requirements: DAppRequirements): string {
    const modelMethods = requirements.dataModels.map(model => `
  async get${model.name}s() {
    try {
      // TODO: Implement actual DKG query for ${model.name}s
      const query = \`
        PREFIX schema: <http://schema.org/>
        SELECT ?${model.name.toLowerCase()} WHERE {
          ?${model.name.toLowerCase()} a schema:${model.name} .
        }
      \`;
      const results = await this.dkg.asset.getByQuery(query);
      return results;
    } catch (error) {
      console.error('Error fetching ${model.name.toLowerCase()}s:', error);
      return [];
    }
  }

  async create${model.name}(${model.name.toLowerCase()}Data) {
    try {
      const asset = {
        '@context': 'https://schema.org/',
        '@type': '${model.name}',
        ...${model.name.toLowerCase()}Data,
        createdAt: new Date().toISOString(),
        id: \`${model.name.toLowerCase()}-\${Date.now()}-\${Math.random().toString(36).substr(2, 9)}\`
      };

      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        tokenAmount: '0'
      });

      return result;
    } catch (error) {
      console.error('Error creating ${model.name.toLowerCase()}:', error);
      throw error;
    }
  }
`).join('\n');

    return `
import pkg from 'dkg.js';
const { DKG } = pkg;

class DKGService {
  constructor() {
    this.dkg = new DKG({
      endpoint: process.env.DKG_ENDPOINT || 'https://dkg-testnet.origin-trail.network',
      logLevel: 'error',
      maxNumberOfRetries: 3
    });
  }
${modelMethods}
}

export const dkgService = new DKGService();

// Export individual functions for easier imports
${requirements.dataModels.map(model => `
export const get${model.name}s = () => dkgService.get${model.name}s();
export const create${model.name} = (data) => dkgService.create${model.name}(data);
`).join('')}
    `.trim();
  }

  private generateBlockchainService(requirements: DAppRequirements): string {
    return `
import { ethers } from 'ethers';

class BlockchainService {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.contracts = {};
  }

  async connect() {
    if (window.ethereum) {
      this.provider = new ethers.BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();
      return true;
    }
    return false;
  }

  // TODO: Add contract interaction methods based on requirements
  ${requirements.smartContracts.map(contract => `
  async interactWith${contract}() {
    // Contract interaction logic for ${contract}
  }
  `).join('\n  ')}
}

export const blockchainService = new BlockchainService();
    `.trim();
  }

  private generateDetailComponent(model: DataModel): string {
    return `
import React from 'react';

export function ${model.name}Detail({ ${model.name.toLowerCase()} }) {
  if (!${model.name.toLowerCase()}) {
    return <div>No ${model.name.toLowerCase()} data provided.</div>;
  }

  return (
    <div className="${model.name.toLowerCase()}-detail">
      <h2>${model.name} Details</h2>
      <div className="detail-content">
        ${model.properties.map(prop => `
        <div className="detail-field">
          <strong>${prop.name}:</strong>
          <span>{${model.name.toLowerCase()}.${prop.name}}</span>
        </div>
        `).join('')}
      </div>
    </div>
  );
}
    `.trim();
  }

  private generateVotingInterface(requirements: DAppRequirements): string {
    return `
import React, { useState } from 'react';

export function VotingInterface() {
  const [selectedOption, setSelectedOption] = useState('');
  const [stakeAmount, setStakeAmount] = useState(0);
  const [voting, setVoting] = useState(false);

  const handleVote = async () => {
    setVoting(true);
    try {
      // TODO: Implement actual voting logic
      console.log('Voting with:', { selectedOption, stakeAmount });
      alert('Vote submitted!');
    } catch (error) {
      console.error('Error voting:', error);
    } finally {
      setVoting(false);
    }
  };

  return (
    <div className="voting-interface">
      <h2>Voting Interface</h2>
      <div className="vote-form">
        <div className="form-field">
          <label>Select Option:</label>
          <select 
            value={selectedOption} 
            onChange={(e) => setSelectedOption(e.target.value)}
          >
            <option value="">Choose an option</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
        
        <div className="form-field">
          <label>Stake Amount (TRAC):</label>
          <input
            type="number"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(Number(e.target.value))}
            min="0"
            step="0.1"
          />
        </div>

        <button 
          onClick={handleVote} 
          disabled={!selectedOption || stakeAmount <= 0 || voting}
          className="vote-btn"
        >
          {voting ? 'Voting...' : 'Submit Vote'}
        </button>
      </div>
    </div>
  );
}
    `.trim();
  }

  private generateStakingDashboard(requirements: DAppRequirements): string {
    return `
import React, { useState } from 'react';

export function StakingDashboard() {
  const [stakeAmount, setStakeAmount] = useState(0);
  const [staking, setStaking] = useState(false);
  const [userStake, setUserStake] = useState(0);

  const handleStake = async () => {
    setStaking(true);
    try {
      // TODO: Implement actual staking logic
      console.log('Staking:', stakeAmount);
      setUserStake(userStake + stakeAmount);
      alert('Tokens staked successfully!');
      setStakeAmount(0);
    } catch (error) {
      console.error('Error staking:', error);
    } finally {
      setStaking(false);
    }
  };

  return (
    <div className="staking-dashboard">
      <h2>Staking Dashboard</h2>
      
      <div className="stake-info">
        <h3>Your Staked Balance: {userStake} TRAC</h3>
      </div>

      <div className="stake-form">
        <div className="form-field">
          <label>Stake Amount (TRAC):</label>
          <input
            type="number"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(Number(e.target.value))}
            min="0"
            step="0.1"
          />
        </div>

        <button 
          onClick={handleStake} 
          disabled={stakeAmount <= 0 || staking}
          className="stake-btn"
        >
          {staking ? 'Staking...' : 'Stake Tokens'}
        </button>
      </div>
    </div>
  );
}
    `.trim();
  }

  private generateAppCss(): string {
    return `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: #f5f5f5;
  color: #333;
}

.app {
  min-height: 100vh;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.app-header h1 {
  font-size: 1.5rem;
  font-weight: 600;
}

.wallet-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.connect-btn {
  background: #4CAF50;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.connect-btn:hover {
  background: #45a049;
}

.connected {
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.app-header nav {
  display: flex;
  gap: 0.5rem;
}

.app-header nav button {
  background: rgba(255,255,255,0.2);
  color: white;
  border: 1px solid rgba(255,255,255,0.3);
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.app-header nav button:hover {
  background: rgba(255,255,255,0.3);
}

.app-main {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.connect-prompt {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.connect-prompt h2 {
  margin-bottom: 1rem;
  color: #333;
}

.dashboard {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.dashboard h2 {
  margin-bottom: 1.5rem;
  color: #333;
}

.dashboard-grid {
  display: grid;
  gap: 2rem;
}

.card {
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.loading, .error {
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  margin: 1rem 0;
}

.loading {
  color: #666;
}

.error {
  color: #d32f2f;
  background: #ffebee;
}

.list {
  display: grid;
  gap: 1rem;
}

.item-actions {
  margin-top: 1rem;
  display: flex;
  gap: 0.5rem;
}

.view-btn, .vote-btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}

.view-btn {
  background: #2196F3;
  color: white;
}

.vote-btn {
  background: #FF9800;
  color: white;
}

.create-form {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  max-width: 500px;
}

.form-field {
  margin-bottom: 1rem;
}

.form-field label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #333;
}

.form-field input,
.form-field select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.form-field input:focus,
.form-field select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.1);
}

.submit-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  width: 100%;
}

.submit-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.message {
  margin-top: 1rem;
  padding: 0.75rem;
  border-radius: 4px;
  text-align: center;
  font-weight: 500;
}

.voting-interface,
.staking-dashboard {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  max-width: 500px;
}

.stake-info {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 6px;
  margin-bottom: 1.5rem;
}

.stake-info h3 {
  color: #333;
  margin: 0;
}
    `.trim();
  }

  private generateBackend(requirements: DAppRequirements, projectName: string): { [filePath: string]: string } {
    return {
      'package.json': JSON.stringify({
        name: `${projectName}-backend`,
        version: "1.0.0",
        type: "module",
        scripts: {
          "dev": "node server.js",
          "start": "node server.js"
        },
        dependencies: {
          "express": "^4.18.0",
          "cors": "^2.8.5",
          "dkg.js": "^6.1.2",
          "dotenv": "^16.0.0"
        }
      }, null, 2),
      
      'server.js': `
import express from 'express';
import cors from 'cors';
import { dkgService } from './services/dkgService.js';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: '${projectName} Backend is running' });
});

// DKG routes
${requirements.dataModels.map(model => `
app.get('/api/${model.name.toLowerCase()}s', async (req, res) => {
  try {
    const ${model.name.toLowerCase()}s = await dkgService.get${model.name}s();
    res.json(${model.name.toLowerCase()}s);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch ${model.name.toLowerCase()}s' });
  }
});

app.post('/api/${model.name.toLowerCase()}s', async (req, res) => {
  try {
    const result = await dkgService.create${model.name}(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create ${model.name.toLowerCase()}' });
  }
});
`).join('\n')}

app.listen(port, () => {
  console.log('🚀 Backend server running on port', port);
});
      `.trim(),
      
      'services/dkgService.js': this.generateDKGService(requirements)
    };
  }

  private generateContracts(requirements: DAppRequirements, projectName: string): { [filePath: string]: string } {
    return {
      'package.json': JSON.stringify({
        name: `${projectName}-contracts`,
        version: "1.0.0",
        scripts: {
          "compile": "npx hardhat compile",
          "deploy": "npx hardhat run scripts/deploy.js --network neuroweb"
        },
        devDependencies: {
          "@nomiclabs/hardhat-ethers": "^2.0.0",
          "hardhat": "^2.0.0",
          "ethers": "^6.0.0"
        }
      }, null, 2)
    };
  }

  private generateDKGIntegration(requirements: DAppRequirements, projectName: string): { [filePath: string]: string } {
    return {
      'schema.graphql': `
# DKG Schema for ${projectName}
${requirements.dataModels.map(model => `
type ${model.name} {
  id: ID!
  ${model.properties.map(prop => `${prop.name}: ${this.graphqlType(prop.type)}${prop.required ? '!' : ''}`).join('\n  ')}
}
`).join('\n')}
      `.trim()
    };
  }

  private generateConfig(requirements: DAppRequirements, projectName: string): { [filePath: string]: string } {
    return {
      'README.md': `
# ${projectName}

## Overview
AI-generated dApp built with Aegis AI Builder

## Features
${requirements.dataModels.map(m => `- ${m.name} Management`).join('\n')}
${requirements.businessLogic.operations.map(op => `- ${op.replace('_', ' ').toUpperCase()}`).join('\n')}

## Data Models
${requirements.dataModels.map(model => `
### ${model.name}
${model.properties.map(prop => `- ${prop.name} (${prop.type})${prop.required ? ' - REQUIRED' : ''}`).join('\n')}
`).join('\n')}

## Setup

### Frontend
\`\`\`bash
cd ${projectName}
npm install
npm run dev
\`\`\`

### Backend  
\`\`\`bash
cd backend
npm install
npm run dev
\`\`\`

## DKG Operations
${requirements.dkgOperations.map(op => `- ${op}`).join('\n')}

## Smart Contracts
${requirements.smartContracts.map(contract => `- ${contract}`).join('\n')}
      `.trim(),

      '.env.example': `
DKG_ENDPOINT=https://dkg-testnet.origin-trail.network
DKG_PUBLIC_KEY=your_public_key_here
DKG_PRIVATE_KEY=your_private_key_here
BACKEND_PORT=3001
      `.trim()
    };
  }

  private graphqlType(type: string): string {
    const typeMap: { [key: string]: string } = {
      'string': 'String',
      'number': 'Float',
      'boolean': 'Boolean',
      'address': 'String',
      'datetime': 'String'
    };
    return typeMap[type] || 'String';
  }
}