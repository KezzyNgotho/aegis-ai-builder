import express from 'express';
import cors from 'cors';
import { AIAgent } from '../core/AIAgent';
import { FileWriter } from '../core/FileWriter';
import { chatStorage, ChatMessage } from '../core/ChatStorage';
import * as path from 'path';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const aiAgent = new AIAgent();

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
      sessionIdToUse = chatStorage.createSession(projectName);
    }

    const session = chatStorage.getSession(sessionIdToUse);
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    // Add user message to chat history
    chatStorage.addMessage(sessionIdToUse, 'user', message);

    // Get conversation history
    const conversationHistory = chatStorage.getMessages(sessionIdToUse);

    // Use project name from session or generate one
    const finalProjectName = projectName || session.projectName || 
      message.toLowerCase().replace(/[^a-z0-9]+/g, '-').substring(0, 30) || 'generated-dapp';

    console.log(`💬 Chat message in session ${sessionIdToUse}: ${message}`);

    // Process message with AI agent
    const result = await aiAgent.processMessage(message, finalProjectName, conversationHistory);

    // Add AI response to chat history
    chatStorage.addMessage(sessionIdToUse, 'assistant', result.response);

    // If dApp should be generated, save it
    let projectData = null;
    if (result.shouldGenerate && result.projectData) {
      const outputDir = path.join(process.cwd(), 'generated-dapps', finalProjectName);
      FileWriter.writeGeneratedCode(result.projectData.generatedCode, outputDir);
      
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
      conversationHistory: chatStorage.getMessages(sessionIdToUse)
    });
  } catch (error: any) {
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
    FileWriter.writeGeneratedCode(result.projectData.generatedCode, outputDir);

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
  } catch (error: any) {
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
  } else {
    res.json({ 
      exists: false 
    });
  }
});

// Get chat session
app.get('/api/chat/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = chatStorage.getSession(sessionId);
    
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
  } catch (error: any) {
    res.status(500).json({ 
      error: 'Failed to get session',
      message: error.message 
    });
  }
});

// List all chat sessions
app.get('/api/sessions', (req, res) => {
  try {
    const sessions = chatStorage.getAllSessions();
    res.json({ success: true, sessions });
  } catch (error: any) {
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
      .filter((item: string) => {
        const itemPath = path.join(projectsDir, item);
        return fs.statSync(itemPath).isDirectory();
      })
      .map((name: string) => ({
        name,
        path: path.join(projectsDir, name),
        createdAt: fs.statSync(path.join(projectsDir, name)).birthtime
      }));
    
    res.json({ projects });
  } catch (error: any) {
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


