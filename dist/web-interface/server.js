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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const AIAgent_1 = require("../core/AIAgent");
const FileWriter_1 = require("../core/FileWriter");
const ChatStorage_1 = require("../core/ChatStorage");
const path = __importStar(require("path"));
const app = (0, express_1.default)();
const port = process.env.PORT || 3001;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
const aiAgent = new AIAgent_1.AIAgent();
// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Aegis AI Builder API is running' });
});
// Chat endpoint - conversational AI agent
app.post('/api/chat', async (req, res) => {
    try {
        const { message, sessionId, projectName } = req.body;
        if (!message) {
            return res.status(400).json({
                error: 'Missing required field: message'
            });
        }
        // Get or create session
        let sessionIdToUse = sessionId;
        if (!sessionIdToUse) {
            sessionIdToUse = ChatStorage_1.chatStorage.createSession(projectName);
        }
        const session = ChatStorage_1.chatStorage.getSession(sessionIdToUse);
        if (!session) {
            return res.status(404).json({ error: 'Session not found' });
        }
        // Add user message to chat history
        ChatStorage_1.chatStorage.addMessage(sessionIdToUse, 'user', message);
        // Get conversation history
        const conversationHistory = ChatStorage_1.chatStorage.getMessages(sessionIdToUse);
        // Use project name from session or generate one
        const finalProjectName = projectName || session.projectName ||
            message.toLowerCase().replace(/[^a-z0-9]+/g, '-').substring(0, 30) || 'generated-dapp';
        console.log(`💬 Chat message in session ${sessionIdToUse}: ${message}`);
        // Process message with AI agent
        const result = await aiAgent.processMessage(message, finalProjectName, conversationHistory);
        // Add AI response to chat history
        ChatStorage_1.chatStorage.addMessage(sessionIdToUse, 'assistant', result.response);
        // If dApp should be generated, save it
        let projectData = null;
        if (result.shouldGenerate && result.projectData) {
            const outputDir = path.join(process.cwd(), 'generated-dapps', finalProjectName);
            FileWriter_1.FileWriter.writeGeneratedCode(result.projectData.generatedCode, outputDir);
            projectData = {
                name: finalProjectName,
                description: message,
                requirements: result.projectData.requirements,
                specification: result.projectData.specification,
                generatedCode: result.projectData.generatedCode,
                outputDir
            };
        }
        // Return response
        res.json({
            success: true,
            sessionId: sessionIdToUse,
            response: result.response,
            project: projectData,
            conversationHistory: ChatStorage_1.chatStorage.getMessages(sessionIdToUse)
        });
    }
    catch (error) {
        console.error('Error processing chat message:', error);
        res.status(500).json({
            error: 'Failed to process message',
            message: error.message
        });
    }
});
// Legacy generate endpoint (for backwards compatibility)
app.post('/api/generate', async (req, res) => {
    try {
        const { prompt, projectName } = req.body;
        if (!prompt || !projectName) {
            return res.status(400).json({
                error: 'Missing required fields: prompt and projectName'
            });
        }
        console.log(`📝 Generating dApp: ${projectName}`);
        console.log(`💬 Prompt: ${prompt}`);
        // Generate the dApp
        const result = await aiAgent.generateDApp(prompt, projectName);
        // Save to generated-dapps directory
        const outputDir = path.join(process.cwd(), 'generated-dapps', projectName);
        FileWriter_1.FileWriter.writeGeneratedCode(result.projectData.generatedCode, outputDir);
        // Return result to frontend
        res.json({
            success: true,
            project: {
                name: projectName,
                description: prompt,
                requirements: result.projectData.requirements,
                specification: result.projectData.specification,
                generatedCode: result.projectData.generatedCode,
                outputDir
            }
        });
    }
    catch (error) {
        console.error('Error generating dApp:', error);
        res.status(500).json({
            error: 'Failed to generate dApp',
            message: error.message
        });
    }
});
// Get project status
app.get('/api/project/:name', (req, res) => {
    const projectName = req.params.name;
    const projectDir = path.join(process.cwd(), 'generated-dapps', projectName);
    // Check if project exists
    const fs = require('fs');
    if (fs.existsSync(projectDir)) {
        res.json({
            exists: true,
            path: projectDir
        });
    }
    else {
        res.json({
            exists: false
        });
    }
});
// Get chat session
app.get('/api/chat/:sessionId', (req, res) => {
    try {
        const { sessionId } = req.params;
        const session = ChatStorage_1.chatStorage.getSession(sessionId);
        if (!session) {
            return res.status(404).json({ error: 'Session not found' });
        }
        res.json({
            success: true,
            session: {
                id: session.id,
                messages: session.messages,
                projectName: session.projectName,
                createdAt: session.createdAt,
                updatedAt: session.updatedAt
            }
        });
    }
    catch (error) {
        res.status(500).json({
            error: 'Failed to get session',
            message: error.message
        });
    }
});
// List all chat sessions
app.get('/api/sessions', (req, res) => {
    try {
        const sessions = ChatStorage_1.chatStorage.getAllSessions();
        res.json({ success: true, sessions });
    }
    catch (error) {
        res.status(500).json({
            error: 'Failed to list sessions',
            message: error.message
        });
    }
});
// List all generated projects
app.get('/api/projects', (req, res) => {
    const fs = require('fs');
    const projectsDir = path.join(process.cwd(), 'generated-dapps');
    try {
        if (!fs.existsSync(projectsDir)) {
            return res.json({ projects: [] });
        }
        const projects = fs.readdirSync(projectsDir)
            .filter((item) => {
            const itemPath = path.join(projectsDir, item);
            return fs.statSync(itemPath).isDirectory();
        })
            .map((name) => ({
            name,
            path: path.join(projectsDir, name),
            createdAt: fs.statSync(path.join(projectsDir, name)).birthtime
        }));
        res.json({ projects });
    }
    catch (error) {
        res.status(500).json({
            error: 'Failed to list projects',
            message: error.message
        });
    }
});
app.listen(port, () => {
    console.log(`🚀 Aegis AI Builder API server running on port ${port}`);
    console.log(`📡 API endpoint: http://localhost:${port}/api`);
});
