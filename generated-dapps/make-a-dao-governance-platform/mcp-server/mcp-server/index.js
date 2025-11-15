import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { tools } from './tools.js';
import { dkgService } from './services/dkgService.js';

const PROJECT_NAME = 'make-a-dao-governance-platform';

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
      case 'get_proposals':
        return await this.handleGetProposals(args);
      case 'get_proposal_by_id':
        return await this.handleGetProposalById(args);
      case 'get_tokens':
        return await this.handleGetTokens(args);
      case 'get_token_by_id':
        return await this.handleGetTokenById(args);
      case 'get_daos':
        return await this.handleGetDaos(args);
      case 'get_dao_by_id':
        return await this.handleGetDaoById(args);
      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  }

  private async handleGetProposals(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for Retrieve all Proposal records from the DKG
    return {
      success: true,
      data: `Mock result for get_proposals`,
      args
    };
  }

  private async handleGetProposalById(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for Get a specific Proposal by its ID
    return {
      success: true,
      data: `Mock result for get_proposal_by_id`,
      args
    };
  }

  private async handleGetTokens(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for Retrieve all Token records from the DKG
    return {
      success: true,
      data: `Mock result for get_tokens`,
      args
    };
  }

  private async handleGetTokenById(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for Get a specific Token by its ID
    return {
      success: true,
      data: `Mock result for get_token_by_id`,
      args
    };
  }

  private async handleGetDaos(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for Retrieve all Dao records from the DKG
    return {
      success: true,
      data: `Mock result for get_daos`,
      args
    };
  }

  private async handleGetDaoById(args: any): Promise<any> {
    // TODO: Implement actual DKG query logic
    // This should query the DKG for Get a specific Dao by its ID
    return {
      success: true,
      data: `Mock result for get_dao_by_id`,
      args
    };
  }

  async run() {
    await this.server.connect(this.transport);
    console.error(`🚀 ${PROJECT_NAME} MCP Server running on stdio`);
  }
}

// Tool handlers

async function getPropoalss(args: any) {
  try {
    const limit = args.limit || 10;
    const offset = args.offset || 0;
    
    // Query DKG for propoals records
    const results = await dkgService.query({
      query: `
        PREFIX schema: <http://schema.org/>
        SELECT ?propoals WHERE {
          ?propoals a schema:Propoals .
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
    throw new Error(`Failed to get propoalss: ${error.message}`);
  }
}


async function GetProposalById(args: any) {
  // TODO: Implement get_proposal_by_id
  return {
    success: true,
    message: `Get a specific Proposal by its ID`,
    args
  };
}


async function getTokens(args: any) {
  try {
    const limit = args.limit || 10;
    const offset = args.offset || 0;
    
    // Query DKG for token records
    const results = await dkgService.query({
      query: `
        PREFIX schema: <http://schema.org/>
        SELECT ?token WHERE {
          ?token a schema:Token .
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
    throw new Error(`Failed to get tokens: ${error.message}`);
  }
}


async function GetTokenById(args: any) {
  // TODO: Implement get_token_by_id
  return {
    success: true,
    message: `Get a specific Token by its ID`,
    args
  };
}


async function getDaos(args: any) {
  try {
    const limit = args.limit || 10;
    const offset = args.offset || 0;
    
    // Query DKG for dao records
    const results = await dkgService.query({
      query: `
        PREFIX schema: <http://schema.org/>
        SELECT ?dao WHERE {
          ?dao a schema:Dao .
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
    throw new Error(`Failed to get daos: ${error.message}`);
  }
}


async function GetDaoById(args: any) {
  // TODO: Implement get_dao_by_id
  return {
    success: true,
    message: `Get a specific Dao by its ID`,
    args
  };
}

const server = new MCPServer();
server.run().catch(console.error);