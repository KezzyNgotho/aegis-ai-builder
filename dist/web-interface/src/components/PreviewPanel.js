"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.PreviewPanel = void 0;
const react_1 = __importStar(require("react"));
const PreviewPanel = ({ project }) => {
    const [activeView, setActiveView] = (0, react_1.useState)('live');
    if (!project) {
        return <div className="preview-panel">No project data available</div>;
    }
    return (<div className="preview-panel">
      <div className="preview-header">
        <h2>🌐 {project.name || 'Generated dApp'} Preview</h2>
        <div className="preview-actions">
          <button className="action-btn primary">Run dApp</button>
          <button className="action-btn">Export</button>
        </div>
      </div>

      <div className="preview-tabs">
        <button className={activeView === 'live' ? 'active' : ''} onClick={() => setActiveView('live')}>
          Live Preview
        </button>
        <button className={activeView === 'specs' ? 'active' : ''} onClick={() => setActiveView('specs')}>
          Specifications
        </button>
        <button className={activeView === 'structure' ? 'active' : ''} onClick={() => setActiveView('structure')}>
          Architecture
        </button>
      </div>

      <div className="preview-content">
        {activeView === 'live' && (<div className="live-preview">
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
          </div>)}

        {activeView === 'specs' && (<div className="specs-preview">
            <div className="specs-grid">
              <div className="spec-card">
                <h4>📊 Data Models</h4>
                <ul>
                  {project.requirements?.dataModels?.map((model, index) => (<li key={index}>{typeof model === 'string' ? model : model.name || JSON.stringify(model)}</li>)) || <li>No data models</li>}
                </ul>
              </div>
              <div className="spec-card">
                <h4>⚙️ Business Logic</h4>
                <ul>
                  {project.requirements?.businessLogic?.operations?.map((logic, index) => (<li key={index}>{logic}</li>)) || project.requirements?.businessLogic?.map((logic, index) => (<li key={index}>{logic}</li>)) || <li>No business logic</li>}
                </ul>
              </div>
              <div className="spec-card">
                <h4>📜 Smart Contracts</h4>
                <ul>
                  {project.requirements?.smartContracts?.map((contract, index) => (<li key={index}>{contract}</li>)) || project.specification?.smartContracts?.map((contract, index) => (<li key={index}>{contract}</li>)) || <li>No smart contracts</li>}
                </ul>
              </div>
              <div className="spec-card">
                <h4>🔗 DKG Operations</h4>
                <ul>
                  {project.requirements?.dkgOperations?.map((op, index) => (<li key={index}>{op}</li>)) || project.specification?.dkgOperations?.map((op, index) => (<li key={index}>{op}</li>)) || <li>No DKG operations</li>}
                </ul>
              </div>
              {project.specification?.mcpTools && project.specification.mcpTools.length > 0 && (<div className="spec-card">
                  <h4>🤖 MCP Tools</h4>
                  <ul>
                    {project.specification.mcpTools.map((tool, index) => (<li key={index}>{tool}</li>))}
                  </ul>
                </div>)}
              {project.specification?.x402Flows && project.specification.x402Flows.length > 0 && (<div className="spec-card">
                  <h4>💳 x402 Flows</h4>
                  <ul>
                    {project.specification.x402Flows.map((flow, index) => (<li key={index}>{flow}</li>))}
                  </ul>
                </div>)}
            </div>
          </div>)}

        {activeView === 'structure' && (<div className="architecture-preview">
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
          </div>)}
      </div>
    </div>);
};
exports.PreviewPanel = PreviewPanel;
