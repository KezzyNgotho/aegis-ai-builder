import React, { useState } from 'react';
import { GeneratedDApp } from '../../App';
import './DAppPreview.css';

interface DAppPreviewProps {
  generatedDApp: GeneratedDApp;
}

export const DAppPreview: React.FC<DAppPreviewProps> = ({ generatedDApp }) => {
  const [activeView, setActiveView] = useState<'specs' | 'structure' | 'live'>('specs');

  const runDApp = () => {
    // This would actually run the generated dApp
    alert('This would open the generated dApp in a new tab or embed it here');
  };

  return (
    <div className="dapp-preview">
      <div className="preview-header">
        <h2>🌐 {generatedDApp.name} Preview</h2>
        <div className="preview-actions">
          <button onClick={runDApp} className="run-btn">
            🚀 Run dApp
          </button>
        </div>
      </div>

      <div className="preview-tabs">
        <button 
          className={activeView === 'specs' ? 'active' : ''}
          onClick={() => setActiveView('specs')}
        >
          📋 Specifications
        </button>
        <button 
          className={activeView === 'structure' ? 'active' : ''}
          onClick={() => setActiveView('structure')}
        >
          🏗️ Architecture
        </button>
        <button 
          className={activeView === 'live' ? 'active' : ''}
          onClick={() => setActiveView('live')}
        >
          👀 Live Preview
        </button>
      </div>

      <div className="preview-content">
        {activeView === 'specs' && (
          <div className="specifications">
            <h3>dApp Specifications</h3>
            <div className="spec-grid">
              <div className="spec-card">
                <h4>Data Models</h4>
                <ul>
                  {generatedDApp.requirements.dataModels.map((model: any) => (
                    <li key={model.name}>
                      <strong>{model.name}</strong>
                      <ul>
                        {model.properties.map((prop: any) => (
                          <li key={prop.name}>{prop.name}: {prop.type}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="spec-card">
                <h4>Business Logic</h4>
                <ul>
                  {generatedDApp.requirements.businessLogic.operations.map((op: string) => (
                    <li key={op}>{op.replace('_', ' ')}</li>
                  ))}
                </ul>
              </div>

              <div className="spec-card">
                <h4>Smart Contracts</h4>
                <ul>
                  {generatedDApp.requirements.smartContracts.map((contract: string) => (
                    <li key={contract}>{contract}</li>
                  ))}
                </ul>
              </div>

              <div className="spec-card">
                <h4>DKG Operations</h4>
                <ul>
                  {generatedDApp.requirements.dkgOperations.slice(0, 5).map((op: string) => (
                    <li key={op}>{op}</li>
                  ))}
                  {generatedDApp.requirements.dkgOperations.length > 5 && (
                    <li>... and {generatedDApp.requirements.dkgOperations.length - 5} more</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeView === 'structure' && (
          <div className="architecture">
            <h3>Project Architecture</h3>
            <div className="arch-diagram">
              {Object.keys(generatedDApp.generatedCode).map(category => (
                <div key={category} className="arch-category">
                  <h4>📁 {category.toUpperCase()}</h4>
                  <div className="file-count">
                    {Object.keys(generatedDApp.generatedCode[category]).length} files
                  </div>
                  <div className="file-list">
                    {Object.keys(generatedDApp.generatedCode[category]).slice(0, 3).map(file => (
                      <div key={file} className="arch-file">📄 {file}</div>
                    ))}
                    {Object.keys(generatedDApp.generatedCode[category]).length > 3 && (
                      <div className="more-files">... and {Object.keys(generatedDApp.generatedCode[category]).length - 3} more</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === 'live' && (
          <div className="live-preview">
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
          </div>
        )}
      </div>
    </div>
  );
};