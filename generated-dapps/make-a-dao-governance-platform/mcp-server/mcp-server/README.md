# make-a-dao-governance-platform MCP Server

MCP (Model Context Protocol) server for AI agent interaction with the make-a-dao-governance-platform dApp.

## Available Tools

### get_proposals
Retrieve all Proposal records from the DKG

**Parameters:**
- `limit`: Maximum number of records to return
- `offset`: Number of records to skip

### get_proposal_by_id
Get a specific Proposal by its ID

**Parameters:**
- `id`: The ID of the Proposal to retrieve (required)

### get_tokens
Retrieve all Token records from the DKG

**Parameters:**
- `limit`: Maximum number of records to return
- `offset`: Number of records to skip

### get_token_by_id
Get a specific Token by its ID

**Parameters:**
- `id`: The ID of the Token to retrieve (required)

### get_daos
Retrieve all Dao records from the DKG

**Parameters:**
- `limit`: Maximum number of records to return
- `offset`: Number of records to skip

### get_dao_by_id
Get a specific Dao by its ID

**Parameters:**
- `id`: The ID of the Dao to retrieve (required)


## Setup

```bash
cd mcp-server
npm install
npm start
```

## Usage

This MCP server can be used with AI agents that support the Model Context Protocol, such as Claude Desktop or other MCP-compatible clients.

The server exposes tools that allow AI agents to:
- Query DKG for data
- Check verification status
- Get voting results
- Retrieve reputation scores
- And more...

## Configuration

Set environment variables in `.env`:
```
DKG_ENDPOINT=https://dkg-testnet.origin-trail.network
DKG_PUBLIC_KEY=your_public_key
DKG_PRIVATE_KEY=your_private_key
```