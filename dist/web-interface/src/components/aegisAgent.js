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
exports.AegisAgent = void 0;
const react_1 = __importStar(require("react"));
const RequirementAnalyzer_1 = require("../../../core/RequirementAnalyzer");
const CodeGenerator_1 = require("../../../core/CodeGenerator");
require("./AegisAgent.css");
const AegisAgent = ({ onDAppGenerated }) => {
    const [userPrompt, setUserPrompt] = (0, react_1.useState)('');
    const [isGenerating, setIsGenerating] = (0, react_1.useState)(false);
    const [conversation, setConversation] = (0, react_1.useState)([]);
    const [projectName, setProjectName] = (0, react_1.useState)('');
    const examplePrompts = [
        "Build a dApp that lets users stake TRAC to vote on news article accuracy",
        "Create a product review system where users earn reputation for good reviews",
        "Make a DAO voting platform for proposal decisions with token-weighted voting",
        "Build a content verification system where validators earn rewards for accurate assessments"
    ];
    const handleGenerate = async () => {
        if (!userPrompt.trim())
            return;
        setIsGenerating(true);
        const userMessage = { type: 'user', content: userPrompt };
        setConversation(prev => [...prev, userMessage]);
        try {
            // Step 1: Analyze requirements
            addAIMessage("🔍 Analyzing your requirements...");
            const analyzer = new RequirementAnalyzer_1.RequirementAnalyzer();
            const requirements = await analyzer.analyze(userPrompt);
            addAIMessage(`✅ Found ${requirements.dataModels.length} data models: ${requirements.dataModels.map(m => m.name).join(', ')}`);
            addAIMessage(`⚙️ Business logic: ${requirements.businessLogic.operations.join(', ')}`);
            // Step 2: Generate code
            addAIMessage("🚀 Generating dApp code...");
            const generator = new CodeGenerator_1.CodeGenerator();
            const autoProjectName = generateProjectName(userPrompt);
            setProjectName(autoProjectName);
            const generatedCode = generator.generate(requirements, autoProjectName);
            addAIMessage("💾 Creating project structure...");
            addAIMessage(`📁 Generated ${Object.keys(generatedCode.frontend).length} frontend files`);
            addAIMessage(`📁 Generated ${Object.keys(generatedCode.backend).length} backend files`);
            // Step 3: Create DApp object
            const generatedDApp = {
                name: autoProjectName,
                description: userPrompt,
                requirements,
                generatedCode,
                status: 'complete'
            };
            addAIMessage("🎉 Your dApp is ready! Check the Preview tab to see it in action.");
            onDAppGenerated(generatedDApp);
        }
        catch (error) {
            addAIMessage(`❌ Error: ${error instanceof Error ? error.message : 'Something went wrong'}`);
        }
        finally {
            setIsGenerating(false);
            setUserPrompt('');
        }
    };
    const addAIMessage = (content) => {
        setConversation(prev => [...prev, { type: 'ai', content }]);
    };
    const handleExampleClick = (example) => {
        setUserPrompt(example);
    };
    const generateProjectName = (prompt) => {
        const words = prompt.toLowerCase().split(' ');
        const keyWords = words.filter(word => word.length > 3 &&
            !['build', 'create', 'make', 'dapp', 'app', 'that', 'with', 'for', 'the'].includes(word));
        if (keyWords.length > 0) {
            return keyWords.slice(0, 2).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('') + 'DApp';
        }
        return 'GeneratedDApp_' + Date.now();
    };
    return (<div className="aegis-agent">
      <div className="agent-header">
        <h2>🤖 Aegis AI Agent</h2>
        <p>Describe the dApp you want to build in natural language</p>
      </div>

      {/* Example Prompts */}
      <div className="example-prompts">
        <h3>Try these examples:</h3>
        <div className="prompt-grid">
          {examplePrompts.map((prompt, index) => (<button key={index} className="prompt-example" onClick={() => handleExampleClick(prompt)} disabled={isGenerating}>
              {prompt}
            </button>))}
        </div>
      </div>

      {/* Conversation */}
      <div className="conversation">
        {conversation.map((message, index) => (<div key={index} className={`message ${message.type}`}>
            <div className="message-avatar">
              {message.type === 'user' ? '👤' : '🤖'}
            </div>
            <div className="message-content">
              {message.content}
            </div>
          </div>))}
        {isGenerating && (<div className="message ai">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>)}
      </div>

      {/* Input Area */}
      <div className="input-area">
        <textarea value={userPrompt} onChange={(e) => setUserPrompt(e.target.value)} placeholder="Describe your dApp... (e.g., 'Build a reputation system for content creators')" disabled={isGenerating} rows={3}/>
        <button onClick={handleGenerate} disabled={!userPrompt.trim() || isGenerating} className="generate-btn">
          {isGenerating ? 'Building...' : '🚀 Build dApp'}
        </button>
      </div>
    </div>);
};
exports.AegisAgent = AegisAgent;
