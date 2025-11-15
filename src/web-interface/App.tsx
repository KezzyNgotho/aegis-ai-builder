import React, { useState } from 'react';
import '../web-interface/src/styles/App.css';

import { ChatPanel } from './src/components/ChatPanel';
import { CodePanel } from './src/components/CodePanel';
import { PreviewPanel } from './src/components/PreviewPanel';
import { ReviewPanel } from './src/components/ReviewPanel';

export type ActiveTab = 'chat' | 'code' | 'preview' | 'review';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat');
  const [generatedProject, setGeneratedProject] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleProjectGenerated = (project: any) => {
    setGeneratedProject(project);
    setActiveTab('preview');
  };

  return (
    <div className="caffeine-app">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <h1>Aegis AI</h1>
          <span className="subtitle">OriginTrail dApp Builder</span>
        </div>
        <div className="header-actions">
          <button className="header-btn">Documentation</button>
          <button className="header-btn primary">Deploy</button>
        </div>
      </header>

      {/* Main Content */}
      <div className="app-main">
        {/* Navigation Tabs */}
        <nav className="app-tabs">
          <button 
            className={`tab ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            💬 Chat
          </button>
          <button 
            className={`tab ${activeTab === 'code' ? 'active' : ''}`}
            onClick={() => setActiveTab('code')}
            disabled={!generatedProject}
          >
            💻 Code
          </button>
          <button 
            className={`tab ${activeTab === 'preview' ? 'active' : ''}`}
            onClick={() => setActiveTab('preview')}
            disabled={!generatedProject}
          >
            🌐 Preview
          </button>
          <button 
            className={`tab ${activeTab === 'review' ? 'active' : ''}`}
            onClick={() => setActiveTab('review')}
            disabled={!generatedProject}
          >
            📊 Review
          </button>
        </nav>

        {/* Content Area */}
        <div className="app-content">
          {activeTab === 'chat' && (
            <ChatPanel 
              onProjectGenerated={handleProjectGenerated}
              isGenerating={isGenerating}
              setIsGenerating={setIsGenerating}
            />
          )}
          
          {activeTab === 'code' && generatedProject && (
            <CodePanel project={generatedProject} />
          )}
          
          {activeTab === 'preview' && generatedProject && (
            <PreviewPanel project={generatedProject} />
          )}
          
          {activeTab === 'review' && generatedProject && (
            <ReviewPanel project={generatedProject} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;