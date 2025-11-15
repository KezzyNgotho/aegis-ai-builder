"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MCPServerGenerator = void 0;
class MCPServerGenerator {
    generate(requirements, projectName) {
        const tools = this.generateMCPTools(requirements);
        return {
            'mcp-server/package.json': this.generatePackageJson(projectName),
            'mcp-server/index.js': this.generateServerCode(projectName, tools),
            'mcp-server/tools.js': this.generateToolsCode(tools),
            'mcp-server/README.md': this.generateREADME(projectName, tools)
        };
    }
    generateMCPTools(requirements) {
        const tools = [];
        // Generate tools based on data models
        requirements.dataModels.forEach(model => {
            const modelName = model.name.toLowerCase();
            tools.push({
                name: `get_${modelName}s`,
                description: `Retrieve all ${model.name} records from the DKG`,
                inputSchema: {
                    type: 'object',
                    properties: {
                        limit: {
                            type: 'number',
                            description: 'Maximum number of records to return',
                            default: 10
                        },
                        offset: {
                            type: 'number',
                            description: 'Number of records to skip',
                            default: 0
                        }
                    }
                }
            });
            tools.push({
                name: `get_${modelName}_by_id`,
                description: `Get a specific ${model.name} by its ID`,
                inputSchema: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string',
                            description: `The ID of the ${model.name} to retrieve`
                        }
                    },
                    required: ['id']
                }
            });
        });
        // Generate tools based on business logic
        if (requirements.businessLogic.operations.includes('voting')) {
            tools.push({
                name: 'get_vote_results',
                description: 'Get voting results and consensus status for a specific item',
                inputSchema: {
                    type: 'object',
                    properties: {
                        targetId: {
                            type: 'string',
                            description: 'The ID of the item being voted on'
                        }
                    },
                    required: ['targetId']
                }
            });
            tools.push({
                name: 'get_vote_history',
                description: 'Get voting history for a user or item',
                inputSchema: {
                    type: 'object',
                    properties: {
                        userId: {
                            type: 'string',
                            description: 'User address to get vote history for'
                        },
                        targetId: {
                            type: 'string',
                            description: 'Item ID to get vote history for'
                        }
                    }
                }
            });
        }
        if (requirements.businessLogic.operations.includes('reputation_system')) {
            tools.push({
                name: 'get_reputation_score',
                description: 'Get reputation score for a user',
                inputSchema: {
                    type: 'object',
                    properties: {
                        userId: {
                            type: 'string',
                            description: 'User address to get reputation for'
                        }
                    },
                    required: ['userId']
                }
            });
            tools.push({
                name: 'get_top_reputable_users',
                description: 'Get list of users with highest reputation scores',
                inputSchema: {
                    type: 'object',
                    properties: {
                        limit: {
                            type: 'number',
                            description: 'Number of top users to return',
                            default: 10
                        }
                    }
                }
            });
        }
        // Add domain-specific tools
        if (requirements.dataModels.some(m => m.name.toLowerCase().includes('article') || m.name.toLowerCase().includes('news'))) {
            tools.push({
                name: 'check_article_veracity',
                description: 'Check the veracity and consensus status of a news article',
                inputSchema: {
                    type: 'object',
                    properties: {
                        articleId: {
                            type: 'string',
                            description: 'The ID of the article to check'
                        }
                    },
                    required: ['articleId']
                }
            });
            tools.push({
                name: 'get_article_sentiment',
                description: 'Get sentiment analysis and voting consensus for an article',
                inputSchema: {
                    type: 'object',
                    properties: {
                        articleId: {
                            type: 'string',
                            description: 'The ID of the article'
                        }
                    },
                    required: ['articleId']
                }
            });
        }
        if (requirements.dataModels.some(m => m.name.toLowerCase().includes('review'))) {
            tools.push({
                name: 'check_review_veracity',
                description: 'Check if a product review is verified and trustworthy',
                inputSchema: {
                    type: 'object',
                    properties: {
                        reviewId: {
                            type: 'string',
                            description: 'The ID of the review to check'
                        },
                        productId: {
                            type: 'string',
                            description: 'The ID of the product'
                        }
                    },
                    required: ['reviewId']
                }
            });
        }
        return tools;
    }
    generatePackageJson(projectName) {
        return JSON.stringify({
            name: `${projectName}-mcp-server`,
            version: "1.0.0",
            description: "MCP Server for AI agent interaction with DKG dApp",
            type: "module",
            main: "index.js",
            scripts: {
                "start": "node index.js",
                "dev": "node --watch index.js"
            },
            dependencies: {
                "@modelcontextprotocol/sdk": "^0.5.0",
                "dkg.js": "^6.1.2",
                "express": "^4.18.0",
                "dotenv": "^16.0.0"
            }
        }, null, 2);
    }
    generateServerCode(projectName, tools) {
        const toolNames = tools.map(t => t.name).join("', '");
        return `
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { tools } from './tools.js';
import { dkgService } from './services/dkgService.js';

const PROJECT_NAME = '${projectName}';

class MCPServer {
  private server: Server;
  private transport: StdioServerTransport;

  constructor() {
    this.server = new Server(
      {
        name: \`\${PROJECT_NAME}-mcp-server\`,
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupHandlers();
    this.transport = new StdioServerTransport();
  }

  private setupHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: tools.map(tool => ({
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
        })),
      };
    });

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        const result = await this.executeTool(name, args || {});
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error: any) {
        return {
          content: [
            {
              type: 'text',
              text: \`Error: \${error.message}\`,
            },
          ],
          isError: true,
        };
      }
    });
  }

  private async executeTool(name: string, args: any): Promise<any> {
    // Route to appropriate tool handler
    switch (name) {
${tools.map(tool => `      case '${tool.name}':
        return await this.handle${this.toPascalCase(tool.name)}(args);`).join('\n')}
      default:
        throw new Error(\`Unknown tool: \${name}\`);
    }
  }

${tools.map(tool => this.generateToolHandler(tool)).join('\n\n')}

  async run() {
    await this.server.connect(this.transport);
    console.error(\`🚀 \${PROJECT_NAME} MCP Server running on stdio\`);
  }
}

// Tool handlers
${tools.map(tool => this.generateToolHandlerMethod(tool)).join('\n\n')}

const server = new MCPServer();
server.run().catch(console.error);
    `.trim();
    }
    generateToolHandler(tool) {
        return `  private async handle${this.toPascalCase(tool.name)}(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for ${tool.description}
    return {
      success: true,
      data: \`Mock result for ${tool.name}\`,
      args
    };
  }`;
    }
    generateToolHandlerMethod(tool) {
        const modelName = this.extractModelName(tool.name);
        if (tool.name.startsWith('get_') && tool.name.endsWith('s')) {
            return `
async function get${this.toPascalCase(modelName)}s(args: any) {
  try {
    const limit = args.limit || 10;
    const offset = args.offset || 0;
    
    // Query DKG for ${modelName} records
    const results = await dkgService.query({
      query: \`
        PREFIX schema: <http://schema.org/>
        SELECT ?${modelName} WHERE {
          ?${modelName} a schema:${this.toPascalCase(modelName)} .
        }
        LIMIT \${limit}
        OFFSET \${offset}
      \`
    });
    
    return {
      success: true,
      count: results.length,
      data: results
    };
  } catch (error: any) {
    throw new Error(\`Failed to get ${modelName}s: \${error.message}\`);
  }
}`;
        }
        if (tool.name.includes('vote_results')) {
            return `
async function getVoteResults(args: any) {
  try {
    const { targetId } = args;
    
    // Query DKG for vote results
    const votes = await dkgService.query({
      query: \`
        PREFIX schema: <http://schema.org/>
        SELECT ?vote WHERE {
          ?vote schema:targetId "\${targetId}" .
        }
      \`
    });
    
    const yesVotes = votes.filter((v: any) => v.choice === true).length;
    const noVotes = votes.filter((v: any) => v.choice === false).length;
    
    return {
      success: true,
      targetId,
      consensus: yesVotes > noVotes ? 'yes' : 'no',
      yesVotes,
      noVotes,
      totalVotes: votes.length
    };
  } catch (error: any) {
    throw new Error(\`Failed to get vote results: \${error.message}\`);
  }
}`;
        }
        if (tool.name.includes('reputation_score')) {
            return `
async function getReputationScore(args: any) {
  try {
    const { userId } = args;
    
    // Query DKG for user reputation
    const reputation = await dkgService.query({
      query: \`
        PREFIX schema: <http://schema.org/>
        SELECT ?reputation WHERE {
          ?reputation schema:user "\${userId}" .
        }
      \`
    });
    
    const score = reputation[0]?.score || 0;
    
    return {
      success: true,
      userId,
      score,
      level: score > 100 ? 'expert' : score > 50 ? 'trusted' : 'beginner'
    };
  } catch (error: any) {
    throw new Error(\`Failed to get reputation: \${error.message}\`);
  }
}`;
        }
        // Default handler
        return `
async function ${this.toPascalCase(tool.name)}(args: any) {
  // TODO: Implement ${tool.name}
  return {
    success: true,
    message: \`${tool.description}\`,
    args
  };
}`;
    }
    generateToolsCode(tools) {
        return `
export const tools = ${JSON.stringify(tools, null, 2)};
    `.trim();
    }
    generateREADME(projectName, tools) {
        return `
# ${projectName} MCP Server

MCP (Model Context Protocol) server for AI agent interaction with the ${projectName} dApp.

## Available Tools

${tools.map(tool => `### ${tool.name}
${tool.description}

**Parameters:**
${Object.entries(tool.inputSchema.properties || {}).map(([key, value]) => `- \`${key}\`: ${value.description || value.type}${tool.inputSchema.required?.includes(key) ? ' (required)' : ''}`).join('\n')}
`).join('\n')}

## Setup

\`\`\`bash
cd mcp-server
npm install
npm start
\`\`\`

## Usage

This MCP server can be used with AI agents that support the Model Context Protocol, such as Claude Desktop or other MCP-compatible clients.

The server exposes tools that allow AI agents to:
- Query DKG for data
- Check verification status
- Get voting results
- Retrieve reputation scores
- And more...

## Configuration

Set environment variables in \`.env\`:
\`\`\`
DKG_ENDPOINT=https://dkg-testnet.origin-trail.network
DKG_PUBLIC_KEY=your_public_key
DKG_PRIVATE_KEY=your_private_key
\`\`\`
    `.trim();
    }
    toPascalCase(str) {
        return str
            .split('_')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join('');
    }
    extractModelName(toolName) {
        if (toolName.startsWith('get_')) {
            const name = toolName.replace('get_', '').replace('s', '');
            return name;
        }
        return toolName;
    }
}
exports.MCPServerGenerator = MCPServerGenerator;
