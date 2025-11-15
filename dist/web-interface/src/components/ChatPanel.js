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
exports.ChatPanel = void 0;
const react_1 = __importStar(require("react"));
const ChatPanel = ({ onProjectGenerated, isGenerating, setIsGenerating }) => {
    const [prompt, setPrompt] = (0, react_1.useState)('');
    const [messages, setMessages] = (0, react_1.useState)([]);
    const [sessionId, setSessionId] = (0, react_1.useState)(null);
    const messagesEndRef = (0, react_1.useRef)(null);
    // Load chat history from localStorage on mount
    (0, react_1.useEffect)(() => {
        const savedSessionId = localStorage.getItem('aegis_chat_session_id');
        const savedMessages = localStorage.getItem('aegis_chat_messages');
        if (savedSessionId) {
            setSessionId(savedSessionId);
        }
        if (savedMessages) {
            try {
                const parsed = JSON.parse(savedMessages);
                setMessages(parsed);
            }
            catch (e) {
                console.error('Failed to parse saved messages', e);
            }
        }
    }, []);
    // Save messages to localStorage whenever they change
    (0, react_1.useEffect)(() => {
        if (messages.length > 0) {
            localStorage.setItem('aegis_chat_messages', JSON.stringify(messages));
        }
    }, [messages]);
    // Save sessionId to localStorage
    (0, react_1.useEffect)(() => {
        if (sessionId) {
            localStorage.setItem('aegis_chat_session_id', sessionId);
        }
    }, [sessionId]);
    const examplePrompts = [
        "Build a voting dApp where users stake TRAC tokens to vote on content accuracy",
        "Create a reputation system for content creators with reward mechanisms",
        "Make a DAO governance platform with token-weighted voting and proposals",
        "Build a product review system where reviewers earn reputation points"
    ];
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, react_1.useEffect)(() => {
        scrollToBottom();
    }, [messages]);
    const handleGenerate = async () => {
        if (!prompt.trim() || isGenerating)
            return;
        setIsGenerating(true);
        const userMessage = prompt.trim();
        const userMessageObj = { type: 'user', content: userMessage };
        setMessages(prev => [...prev, userMessageObj]);
        try {
            // Show thinking indicator
            const thinkingMessage = { type: 'ai', content: '🤔 Thinking...' };
            setMessages(prev => [...prev, thinkingMessage]);
            // Call the chat API
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
            const response = await fetch(`${apiUrl}/api/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: userMessage,
                    sessionId: sessionId,
                    projectName: undefined // Let server generate from context
                })
            });
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Failed to process message');
            }
            const data = await response.json();
            // Update session ID if we got a new one
            if (data.sessionId && data.sessionId !== sessionId) {
                setSessionId(data.sessionId);
            }
            // Remove thinking message and add AI response
            setMessages(prev => {
                const filtered = prev.filter(msg => msg.content !== '🤔 Thinking...');
                return [...filtered, { type: 'ai', content: data.response }];
            });
            // If a project was generated, process it
            if (data.project) {
                // Helper to flatten generated code structure for display
                const flattenGeneratedCode = (generatedCode) => {
                    const files = {};
                    // Flatten all categories
                    Object.keys(generatedCode).forEach(category => {
                        if (generatedCode[category] && typeof generatedCode[category] === 'object') {
                            Object.entries(generatedCode[category]).forEach(([filePath, content]) => {
                                files[`${category}/${filePath}`] = content;
                            });
                        }
                    });
                    return files;
                };
                const project = {
                    name: data.project.name,
                    description: data.project.description || userMessage,
                    requirements: data.project.requirements,
                    specification: data.project.specification,
                    generatedCode: data.project.generatedCode,
                    files: flattenGeneratedCode(data.project.generatedCode)
                };
                onProjectGenerated(project);
            }
        }
        catch (error) {
            console.error('Error processing message:', error);
            setMessages(prev => {
                const filtered = prev.filter(msg => msg.content !== '🤔 Thinking...');
                return [...filtered, {
                        type: 'ai',
                        content: `❌ Error: ${error.message || 'Failed to process message. Please try again.'}`
                    }];
            });
        }
        finally {
            setIsGenerating(false);
            setPrompt('');
        }
    };
    const handleNewChat = () => {
        setMessages([]);
        setSessionId(null);
        localStorage.removeItem('aegis_chat_session_id');
        localStorage.removeItem('aegis_chat_messages');
    };
    const handleExampleClick = (example) => {
        setPrompt(example);
    };
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleGenerate();
        }
    };
    return (<div className="chat-panel">
      {/* Header with New Chat button */}
      <div className="chat-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3>Chat with Aegis AI</h3>
        {messages.length > 0 && (<button onClick={handleNewChat} className="new-chat-btn" style={{
                padding: '0.5rem 1rem',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
            }}>
            New Chat
          </button>)}
      </div>

      {/* Example Prompts - only show if no messages */}
      {messages.length === 0 && (<div className="examples-section">
          <h3>Start with an example</h3>
          <div className="examples-grid">
            {examplePrompts.map((example, index) => (<button key={index} className="example-card" onClick={() => handleExampleClick(example)} disabled={isGenerating}>
                {example}
              </button>))}
          </div>
        </div>)}

      {/* Chat Messages */}
      <div className="messages-container">
        {messages.map((message, index) => (<div key={index} className={`message ${message.type}`}>
            <div className="message-avatar">
              {message.type === 'user' ? '👤' : '🤖'}
            </div>
            <div className="message-content" style={{ whiteSpace: 'pre-wrap' }}>
              {message.content.split('\n').map((line, i) => (<react_1.default.Fragment key={i}>
                  {line}
                  {i < message.content.split('\n').length - 1 && <br />}
                </react_1.default.Fragment>))}
            </div>
          </div>))}
        <div ref={messagesEndRef}/>
      </div>

      {/* Input Area */}
      <div className="input-section">
        <div className="input-container">
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} onKeyPress={handleKeyPress} placeholder={messages.length === 0 ? "Describe the dApp you want to build..." : "Continue the conversation..."} disabled={isGenerating} rows={3}/>
          <button onClick={handleGenerate} disabled={!prompt.trim() || isGenerating} className="generate-btn">
            {isGenerating ? (<div className="loading">
                <div className="spinner"></div>
                Generating...
              </div>) : ('Generate →')}
          </button>
        </div>
      </div>
    </div>);
};
exports.ChatPanel = ChatPanel;
