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
exports.DAppPreview = void 0;
const react_1 = __importStar(require("react"));
require("./DAppPreview.css");
const DAppPreview = ({ generatedDApp }) => {
    const [activeView, setActiveView] = (0, react_1.useState)('specs');
    const runDApp = () => {
        // This would actually run the generated dApp
        alert('This would open the generated dApp in a new tab or embed it here');
    };
    return (<div className="dapp-preview">
      <div className="preview-header">
        <h2>🌐 {generatedDApp.name} Preview</h2>
        <div className="preview-actions">
          <button onClick={runDApp} className="run-btn">
            🚀 Run dApp
          </button>
        </div>
      </div>

      <div className="preview-tabs">
        <button className={activeView === 'specs' ? 'active' : ''} onClick={() => setActiveView('specs')}>
          📋 Specifications
        </button>
        <button className={activeView === 'structure' ? 'active' : ''} onClick={() => setActiveView('structure')}>
          🏗️ Architecture
        </button>
        <button className={activeView === 'live' ? 'active' : ''} onClick={() => setActiveView('live')}>
          👀 Live Preview
        </button>
      </div>

      <div className="preview-content">
        {activeView === 'specs' && (<div className="specifications">
            <h3>dApp Specifications</h3>
            <div className="spec-grid">
              <div className="spec-card">
                <h4>Data Models</h4>
                <ul>
                  {generatedDApp.requirements.dataModels.map((model) => (<li key={model.name}>
                      <strong>{model.name}</strong>
                      <ul>
                        {model.properties.map((prop) => (<li key={prop.name}>{prop.name}: {prop.type}</li>))}
                      </ul>
                    </li>))}
                </ul>
              </div>

              <div className="spec-card">
                <h4>Business Logic</h4>
                <ul>
                  {generatedDApp.requirements.businessLogic.operations.map((op) => (<li key={op}>{op.replace('_', ' ')}</li>))}
                </ul>
              </div>

              <div className="spec-card">
                <h4>Smart Contracts</h4>
                <ul>
                  {generatedDApp.requirements.smartContracts.map((contract) => (<li key={contract}>{contract}</li>))}
                </ul>
              </div>

              <div className="spec-card">
                <h4>DKG Operations</h4>
                <ul>
                  {generatedDApp.requirements.dkgOperations.slice(0, 5).map((op) => (<li key={op}>{op}</li>))}
                  {generatedDApp.requirements.dkgOperations.length > 5 && (<li>... and {generatedDApp.requirements.dkgOperations.length - 5} more</li>)}
                </ul>
              </div>
            </div>
          </div>)}

        {activeView === 'structure' && (<div className="architecture">
            <h3>Project Architecture</h3>
            <div className="arch-diagram">
              {Object.keys(generatedDApp.generatedCode).map(category => (<div key={category} className="arch-category">
                  <h4>📁 {category.toUpperCase()}</h4>
                  <div className="file-count">
                    {Object.keys(generatedDApp.generatedCode[category]).length} files
                  </div>
                  <div className="file-list">
                    {Object.keys(generatedDApp.generatedCode[category]).slice(0, 3).map(file => (<div key={file} className="arch-file">📄 {file}</div>))}
                    {Object.keys(generatedDApp.generatedCode[category]).length > 3 && (<div className="more-files">... and {Object.keys(generatedDApp.generatedCode[category]).length - 3} more</div>)}
                  </div>
                </div>))}
            </div>
          </div>)}

        {activeView === 'live' && (<div className="live-preview">
            <h3>Live dApp Preview</h3>
            <div className="preview-frame">
              <p>🚀 The generated dApp would run here</p>
              <p>Features included:</p>
              <ul>
                <li>React frontend with wallet connectivity</li>
                <li>DKG integration for decentralized data</li>
                <li>Smart contract interactions</li>
                <li>Professional UI/UX design</li>
              </ul>
              <button onClick={runDApp} className="cta-btn">
                Launch dApp in New Tab
              </button>
            </div>
          </div>)}
      </div>
    </div>);
};
exports.DAppPreview = DAppPreview;
