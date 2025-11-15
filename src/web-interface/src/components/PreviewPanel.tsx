import React, { useState } from 'react';

interface PreviewPanelProps {
  project: any;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({ project }) => {
  const [activeView, setActiveView] = useState<'live' | 'specs' | 'structure'>('live');

  if (!project) {
    return <div className="preview-panel">No project data available</div>;
  }

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <h2>🌐 {project.name || 'Generated dApp'} Preview</h2>
        <div className="preview-actions">
          <button className="action-btn primary">Run dApp</button>
          <button className="action-btn">Export</button>
        </div>
      </div>

      <div className="preview-tabs">
        <button 
          className={activeView === 'live' ? 'active' : ''}
          onClick={() => setActiveView('live')}
        >
          Live Preview
        </button>
        <button 
          className={activeView === 'specs' ? 'active' : ''}
          onClick={() => setActiveView('specs')}
        >
          Specifications
        </button>
        <button 
          className={activeView === 'structure' ? 'active' : ''}
          onClick={() => setActiveView('structure')}
        >
          Architecture
        </button>
      </div>

      <div className="preview-content">
        {activeView === 'live' && (
          <div className="live-preview">
            <div className="preview-frame">
              <div className="frame-header">
                <div className="frame-controls">
                  <span className="control red"></span>
                  <span className="control yellow"></span>
                  <span className="control green"></span>
                </div>
                <span className="frame-url">localhost:3000</span>
              </div>
              <div className="frame-content">
                <div className="mock-app">
                  <header className="mock-header">
                    <h1>🚀 {project.name}</h1>
                    <button className="mock-btn">Connect Wallet</button>
                  </header>
                  <main className="mock-main">
                    <div className="mock-card">
                      <h3>Decentralized Voting</h3>
                      <p>Cast your vote using staked tokens</p>
                      <button className="mock-btn primary">Vote Now</button>
                    </div>
                    <div className="mock-stats">
                      <div className="stat">
                        <strong>Total Votes</strong>
                        <span>1,234</span>
                      </div>
                      <div className="stat">
                        <strong>Active Voters</strong>
                        <span>89</span>
                      </div>
                    </div>
                  </main>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'specs' && (
          <div className="specs-preview">
            <div className="specs-grid">
              <div className="spec-card">
                <h4>📊 Data Models</h4>
                <ul>
                  {project.requirements?.dataModels?.map((model: any, index: number) => (
                    <li key={index}>{typeof model === 'string' ? model : model.name || JSON.stringify(model)}</li>
                  )) || <li>No data models</li>}
                </ul>
              </div>
              <div className="spec-card">
                <h4>⚙️ Business Logic</h4>
                <ul>
                  {project.requirements?.businessLogic?.operations?.map((logic: string, index: number) => (
                    <li key={index}>{logic}</li>
                  )) || project.requirements?.businessLogic?.map((logic: string, index: number) => (
                    <li key={index}>{logic}</li>
                  )) || <li>No business logic</li>}
                </ul>
              </div>
              <div className="spec-card">
                <h4>📜 Smart Contracts</h4>
                <ul>
                  {project.requirements?.smartContracts?.map((contract: string, index: number) => (
                    <li key={index}>{contract}</li>
                  )) || project.specification?.smartContracts?.map((contract: string, index: number) => (
                    <li key={index}>{contract}</li>
                  )) || <li>No smart contracts</li>}
                </ul>
              </div>
              <div className="spec-card">
                <h4>🔗 DKG Operations</h4>
                <ul>
                  {project.requirements?.dkgOperations?.map((op: string, index: number) => (
                    <li key={index}>{op}</li>
                  )) || project.specification?.dkgOperations?.map((op: string, index: number) => (
                    <li key={index}>{op}</li>
                  )) || <li>No DKG operations</li>}
                </ul>
              </div>
              {project.specification?.mcpTools && project.specification.mcpTools.length > 0 && (
                <div className="spec-card">
                  <h4>🤖 MCP Tools</h4>
                  <ul>
                    {project.specification.mcpTools.map((tool: string, index: number) => (
                      <li key={index}>{tool}</li>
                    ))}
                  </ul>
                </div>
              )}
              {project.specification?.x402Flows && project.specification.x402Flows.length > 0 && (
                <div className="spec-card">
                  <h4>💳 x402 Flows</h4>
                  <ul>
                    {project.specification.x402Flows.map((flow: string, index: number) => (
                      <li key={index}>{flow}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {activeView === 'structure' && (
          <div className="architecture-preview">
            <div className="arch-diagram">
              <div className="arch-layer">
                <h4>🎨 Frontend (React)</h4>
                <div className="arch-components">
                  <span>App.jsx</span>
                  <span>VotingInterface.jsx</span>
                  <span>WalletConnector.jsx</span>
                </div>
              </div>
              <div className="arch-layer">
                <h4>🔧 Services</h4>
                <div className="arch-components">
                  <span>dkgService.js</span>
                  <span>blockchainService.js</span>
                </div>
              </div>
              <div className="arch-layer">
                <h4>⛓️ Blockchain</h4>
                <div className="arch-components">
                  <span>StakingContract</span>
                  <span>VotingContract</span>
                </div>
              </div>
              <div className="arch-layer">
                <h4>🗃️ DKG</h4>
                <div className="arch-components">
                  <span>OriginTrail DKG</span>
                  <span>Knowledge Assets</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};