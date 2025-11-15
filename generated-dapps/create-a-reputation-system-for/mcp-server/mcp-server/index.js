import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { tools } from './tools.js';
import { dkgService } from './services/dkgService.js';

const PROJECT_NAME = 'create-a-reputation-system-for';

class MCPServer {
  private server: Server;
  private transport: StdioServerTransport;

  constructor() {
    this.server = new Server(
      {
        name: `${PROJECT_NAME}-mcp-server`,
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
              text: `Error: ${error.message}`,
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
      case 'get_contents':
        return await this.handleGetContents(args);
      case 'get_content_by_id':
        return await this.handleGetContentById(args);
      case 'get_reputations':
        return await this.handleGetReputations(args);
      case 'get_reputation_by_id':
        return await this.handleGetReputationById(args);
      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  }

  private async handleGetContents(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for Retrieve all Content records from the DKG
    return {
      success: true,
      data: `Mock result for get_contents`,
      args
    };
  }

  private async handleGetContentById(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for Get a specific Content by its ID
    return {
      success: true,
      data: `Mock result for get_content_by_id`,
      args
    };
  }

  private async handleGetReputations(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for Retrieve all Reputation records from the DKG
    return {
      success: true,
      data: `Mock result for get_reputations`,
      args
    };
  }

  private async handleGetReputationById(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for Get a specific Reputation by its ID
    return {
      success: true,
      data: `Mock result for get_reputation_by_id`,
      args
    };
  }

  async run() {
    await this.server.connect(this.transport);
    console.error(`🚀 ${PROJECT_NAME} MCP Server running on stdio`);
  }
}

// Tool handlers

async function getContents(args: any) {
  try {
    const limit = args.limit || 10;
    const offset = args.offset || 0;
    
    // Query DKG for content records
    const results = await dkgService.query({
      query: `
        PREFIX schema: <http://schema.org/>
        SELECT ?content WHERE {
          ?content a schema:Content .
        }
        LIMIT ${limit}
        OFFSET ${offset}
      `
    });
    
    return {
      success: true,
      count: results.length,
      data: results
    };
  } catch (error: any) {
    throw new Error(`Failed to get contents: ${error.message}`);
  }
}


async function GetContentById(args: any) {
  // TODO: Implement get_content_by_id
  return {
    success: true,
    message: `Get a specific Content by its ID`,
    args
  };
}


async function getReputations(args: any) {
  try {
    const limit = args.limit || 10;
    const offset = args.offset || 0;
    
    // Query DKG for reputation records
    const results = await dkgService.query({
      query: `
        PREFIX schema: <http://schema.org/>
        SELECT ?reputation WHERE {
          ?reputation a schema:Reputation .
        }
        LIMIT ${limit}
        OFFSET ${offset}
      `
    });
    
    return {
      success: true,
      count: results.length,
      data: results
    };
  } catch (error: any) {
    throw new Error(`Failed to get reputations: ${error.message}`);
  }
}


async function GetReputationById(args: any) {
  // TODO: Implement get_reputation_by_id
  return {
    success: true,
    message: `Get a specific Reputation by its ID`,
    args
  };
}

const server = new MCPServer();
server.run().catch(console.error);