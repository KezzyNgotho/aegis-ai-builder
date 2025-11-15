"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIAgent = void 0;
const RequirementAnalyzer_1 = require("./RequirementAnalyzer");
const CodeGenerator_1 = require("./CodeGenerator");
const SpecificationParser_1 = require("./SpecificationParser");
class AIAgent {
    /**
     * Process a user message and generate a response based on conversation context
     */
    async processMessage(userPrompt, projectName, conversationHistory = []) {
        // Analyze the user's intent
        const intent = this.analyzeIntent(userPrompt, conversationHistory);
        // If user wants to generate/modify a dApp
        if (intent.type === 'generate' || intent.type === 'modify') {
            return await this.generateDApp(userPrompt, projectName, conversationHistory);
        }
        // If user is asking a question
        if (intent.type === 'question') {
            return {
                response: this.answerQuestion(userPrompt, conversationHistory)
            };
        }
        // Default: acknowledge and ask for clarification
        return {
            response: "I'm here to help you build dApps on OriginTrail! Would you like me to generate a new dApp, modify an existing one, or answer a question?"
        };
    }
    /**
     * Generate dApp based on user prompt and conversation context
     */
    async generateDApp(userPrompt, projectName, conversationHistory = []) {
        // Build context from conversation history
        const context = this.buildContext(userPrompt, conversationHistory);
        console.log('🔍 Parsing specification with context...');
        const specParser = new SpecificationParser_1.SpecificationParser();
        const specification = specParser.parse(context);
        console.log('🔍 Analyzing requirements...');
        const analyzer = new RequirementAnalyzer_1.RequirementAnalyzer();
        const requirements = await analyzer.analyze(context);
        console.log('🚀 Generating code...');
        const generator = new CodeGenerator_1.CodeGenerator();
        const generatedCode = generator.generate(requirements, projectName, specification);
        const projectData = {
            requirements,
            specification,
            generatedCode
        };
        // Generate a conversational response
        const response = this.generateResponse(requirements, specification);
        return {
            response,
            shouldGenerate: true,
            projectData
        };
    }
    /**
     * Analyze user intent from prompt and conversation history
     */
    analyzeIntent(prompt, history) {
        const promptLower = prompt.toLowerCase();
        // Check for generation keywords
        if (promptLower.match(/\b(create|build|make|generate|build me|make me|create a|build a|make a)\b/)) {
            return { type: 'generate' };
        }
        // Check for modification keywords
        if (promptLower.match(/\b(change|modify|update|add|remove|edit|fix|improve)\b/)) {
            return { type: 'modify' };
        }
        // Check for question keywords
        if (promptLower.match(/\b(what|how|why|when|where|can you|explain|tell me|show me)\b/) || promptLower.includes('?')) {
            return { type: 'question' };
        }
        // If there's existing conversation, assume continuation
        if (history.length > 0) {
            return { type: 'modify' };
        }
        return { type: 'generate' };
    }
    /**
     * Build context from current prompt and conversation history
     */
    buildContext(currentPrompt, history) {
        if (history.length === 0) {
            return currentPrompt;
        }
        // Get recent conversation (last 5 exchanges)
        const recentHistory = history.slice(-10);
        const contextParts = [];
        // Add previous conversation
        recentHistory.forEach(msg => {
            if (msg.role === 'user') {
                contextParts.push(`Previous requirement: ${msg.content}`);
            }
        });
        // Add current prompt
        contextParts.push(`Current requirement: ${currentPrompt}`);
        return contextParts.join('\n\n');
    }
    /**
     * Generate a conversational response about what was generated
     */
    generateResponse(requirements, specification) {
        const dataModels = requirements.dataModels?.length || 0;
        const operations = requirements.businessLogic?.operations?.length || 0;
        const contracts = requirements.smartContracts?.length || 0;
        const mcpTools = specification.mcpTools?.length || 0;
        const x402Flows = specification.x402Flows?.length || 0;
        let response = `✅ I've generated your dApp! Here's what I created:\n\n`;
        response += `📊 **Data Models**: ${dataModels} models\n`;
        response += `⚙️ **Business Logic**: ${operations} operations\n`;
        response += `📜 **Smart Contracts**: ${contracts} contracts\n`;
        if (mcpTools > 0) {
            response += `🤖 **MCP Tools**: ${mcpTools} tools for AI agent interaction\n`;
        }
        if (x402Flows > 0) {
            response += `💳 **x402 Flows**: ${x402Flows} payment flows\n`;
        }
        response += `\n🚀 Your dApp is ready! Check the Preview tab to see it.`;
        return response;
    }
    /**
     * Answer user questions based on conversation context
     */
    answerQuestion(prompt, history) {
        const promptLower = prompt.toLowerCase();
        // Questions about DKG
        if (promptLower.includes('dkg') || promptLower.includes('knowledge')) {
            return "DKG (Decentralized Knowledge Graph) is OriginTrail's protocol for publishing and querying verifiable data. Your generated dApp includes DKG integration for storing and retrieving data on-chain.";
        }
        // Questions about MCP
        if (promptLower.includes('mcp') || promptLower.includes('model context')) {
            return "MCP (Model Context Protocol) allows AI agents to interact with your dApp. I've generated MCP tools that let AI agents query your dApp's data and perform operations.";
        }
        // Questions about x402
        if (promptLower.includes('x402') || promptLower.includes('payment')) {
            return "x402 is OriginTrail's payment protocol for premium data access. Your dApp includes x402 integration for handling payments and subscriptions.";
        }
        // Questions about smart contracts
        if (promptLower.includes('contract') || promptLower.includes('blockchain')) {
            return "I've generated Solidity smart contracts for your dApp that will be deployed on NeuroWeb. These handle the core business logic like staking, voting, and rewards.";
        }
        // Default response
        return "I'm here to help you build dApps on OriginTrail! You can ask me to create a new dApp, modify an existing one, or ask questions about DKG, MCP, x402, or smart contracts. What would you like to do?";
    }
}
exports.AIAgent = AIAgent;
