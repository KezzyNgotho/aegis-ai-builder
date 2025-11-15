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
const react_1 = __importStar(require("react"));
require("../web-interface/src/styles/App.css");
const ChatPanel_1 = require("./src/components/ChatPanel");
const CodePanel_1 = require("./src/components/CodePanel");
const PreviewPanel_1 = require("./src/components/PreviewPanel");
const ReviewPanel_1 = require("./src/components/ReviewPanel");
function App() {
    const [activeTab, setActiveTab] = (0, react_1.useState)('chat');
    const [generatedProject, setGeneratedProject] = (0, react_1.useState)(null);
    const [isGenerating, setIsGenerating] = (0, react_1.useState)(false);
    const handleProjectGenerated = (project) => {
        setGeneratedProject(project);
        setActiveTab('preview');
    };
    return (<div className="caffeine-app">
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
          <button className={`tab ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setActiveTab('chat')}>
            💬 Chat
          </button>
          <button className={`tab ${activeTab === 'code' ? 'active' : ''}`} onClick={() => setActiveTab('code')} disabled={!generatedProject}>
            💻 Code
          </button>
          <button className={`tab ${activeTab === 'preview' ? 'active' : ''}`} onClick={() => setActiveTab('preview')} disabled={!generatedProject}>
            🌐 Preview
          </button>
          <button className={`tab ${activeTab === 'review' ? 'active' : ''}`} onClick={() => setActiveTab('review')} disabled={!generatedProject}>
            📊 Review
          </button>
        </nav>

        {/* Content Area */}
        <div className="app-content">
          {activeTab === 'chat' && (<ChatPanel_1.ChatPanel onProjectGenerated={handleProjectGenerated} isGenerating={isGenerating} setIsGenerating={setIsGenerating}/>)}
          
          {activeTab === 'code' && generatedProject && (<CodePanel_1.CodePanel project={generatedProject}/>)}
          
          {activeTab === 'preview' && generatedProject && (<PreviewPanel_1.PreviewPanel project={generatedProject}/>)}
          
          {activeTab === 'review' && generatedProject && (<ReviewPanel_1.ReviewPanel project={generatedProject}/>)}
        </div>
      </div>
    </div>);
}
exports.default = App;
