# create-a-reputation-system-for MCP Server

MCP (Model Context Protocol) server for AI agent interaction with the create-a-reputation-system-for dApp.

## Available Tools

### get_contents
Retrieve all Content records from the DKG

**Parameters:**
- `limit`: Maximum number of records to return
- `offset`: Number of records to skip

### get_content_by_id
Get a specific Content by its ID

**Parameters:**
- `id`: The ID of the Content to retrieve (required)

### get_reputations
Retrieve all Reputation records from the DKG

**Parameters:**
- `limit`: Maximum number of records to return
- `offset`: Number of records to skip

### get_reputation_by_id
Get a specific Reputation by its ID

**Parameters:**
- `id`: The ID of the Reputation to retrieve (required)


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