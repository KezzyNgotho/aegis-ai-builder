import React, { useState } from 'react';
import { RequirementAnalyzer } from '../../../core/RequirementAnalyzer';
import { CodeGenerator } from '../../../core/CodeGenerator';
import { GeneratedDApp } from '../../App';
import './AegisAgent.css';

interface AegisAgentProps {
  onDAppGenerated: (dapp: GeneratedDApp) => void;
}

export const AegisAgent: React.FC<AegisAgentProps> = ({ onDAppGenerated }) => {
  const [userPrompt, setUserPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [conversation, setConversation] = useState<Array<{type: 'user' | 'ai', content: string}>>([]);
  const [projectName, setProjectName] = useState('');

  const examplePrompts = [
    "Build a dApp that lets users stake TRAC to vote on news article accuracy",
    "Create a product review system where users earn reputation for good reviews",
    "Make a DAO voting platform for proposal decisions with token-weighted voting",
    "Build a content verification system where validators earn rewards for accurate assessments"
  ];

  const handleGenerate = async () => {
    if (!userPrompt.trim()) return;

    setIsGenerating(true);
    const userMessage = { type: 'user' as const, content: userPrompt };
    setConversation(prev => [...prev, userMessage]);

    try {
      // Step 1: Analyze requirements
      addAIMessage("🔍 Analyzing your requirements...");
      const analyzer = new RequirementAnalyzer();
      const requirements = await analyzer.analyze(userPrompt);
      
      addAIMessage(`✅ Found ${requirements.dataModels.length} data models: ${requirements.dataModels.map(m => m.name).join(', ')}`);
      addAIMessage(`⚙️ Business logic: ${requirements.businessLogic.operations.join(', ')}`);

      // Step 2: Generate code
      addAIMessage("🚀 Generating dApp code...");
      const generator = new CodeGenerator();
      const autoProjectName = generateProjectName(userPrompt);
      setProjectName(autoProjectName);
      
      const generatedCode = generator.generate(requirements, autoProjectName);
      
      addAIMessage("💾 Creating project structure...");
      addAIMessage(`📁 Generated ${Object.keys(generatedCode.frontend).length} frontend files`);
      addAIMessage(`📁 Generated ${Object.keys(generatedCode.backend).length} backend files`);

      // Step 3: Create DApp object
      const generatedDApp: GeneratedDApp = {
        name: autoProjectName,
        description: userPrompt,
        requirements,
        generatedCode,
        status: 'complete'
      };

      addAIMessage("🎉 Your dApp is ready! Check the Preview tab to see it in action.");
      onDAppGenerated(generatedDApp);

    } catch (error) {
      addAIMessage(`❌ Error: ${error instanceof Error ? error.message : 'Something went wrong'}`);
    } finally {
      setIsGenerating(false);
      setUserPrompt('');
    }
  };

  const addAIMessage = (content: string) => {
    setConversation(prev => [...prev, { type: 'ai', content }]);
  };

  const handleExampleClick = (example: string) => {
    setUserPrompt(example);
  };

  const generateProjectName = (prompt: string): string => {
    const words = prompt.toLowerCase().split(' ');
    const keyWords = words.filter(word => 
      word.length > 3 && 
      !['build', 'create', 'make', 'dapp', 'app', 'that', 'with', 'for', 'the'].includes(word)
    );
    
    if (keyWords.length > 0) {
      return keyWords.slice(0, 2).map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join('') + 'DApp';
    }
    
    return 'GeneratedDApp_' + Date.now();
  };

  return (
    <div className="aegis-agent">
      <div className="agent-header">
        <h2>🤖 Aegis AI Agent</h2>
        <p>Describe the dApp you want to build in natural language</p>
      </div>

      {/* Example Prompts */}
      <div className="example-prompts">
        <h3>Try these examples:</h3>
        <div className="prompt-grid">
          {examplePrompts.map((prompt, index) => (
            <button
              key={index}
              className="prompt-example"
              onClick={() => handleExampleClick(prompt)}
              disabled={isGenerating}
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation */}
      <div className="conversation">
        {conversation.map((message, index) => (
          <div key={index} className={`message ${message.type}`}>
            <div className="message-avatar">
              {message.type === 'user' ? '👤' : '🤖'}
            </div>
            <div className="message-content">
              {message.content}
            </div>
          </div>
        ))}
        {isGenerating && (
          <div className="message ai">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="input-area">
        <textarea
          value={userPrompt}
          onChange={(e) => setUserPrompt(e.target.value)}
          placeholder="Describe your dApp... (e.g., 'Build a reputation system for content creators')"
          disabled={isGenerating}
          rows={3}
        />
        <button 
          onClick={handleGenerate}
          disabled={!userPrompt.trim() || isGenerating}
          className="generate-btn"
        >
          {isGenerating ? 'Building...' : '🚀 Build dApp'}
        </button>
      </div>
    </div>
  );
};