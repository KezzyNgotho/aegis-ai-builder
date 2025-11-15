export const tools = [
  {
    "name": "get_proposals",
    "description": "Retrieve all Proposal records from the DKG",
    "inputSchema": {
      "type": "object",
      "properties": {
        "limit": {
          "type": "number",
          "description": "Maximum number of records to return",
          "default": 10
        },
        "offset": {
          "type": "number",
          "description": "Number of records to skip",
          "default": 0
        }
      }
    }
  },
  {
    "name": "get_proposal_by_id",
    "description": "Get a specific Proposal by its ID",
    "inputSchema": {
      "type": "object",
      "properties": {
        "id": {
          "type": "string",
          "description": "The ID of the Proposal to retrieve"
        }
      },
      "required": [
        "id"
      ]
    }
  },
  {
    "name": "get_tokens",
    "description": "Retrieve all Token records from the DKG",
    "inputSchema": {
      "type": "object",
      "properties": {
        "limit": {
          "type": "number",
          "description": "Maximum number of records to return",
          "default": 10
        },
        "offset": {
          "type": "number",
          "description": "Number of records to skip",
          "default": 0
        }
      }
    }
  },
  {
    "name": "get_token_by_id",
    "description": "Get a specific Token by its ID",
    "inputSchema": {
      "type": "object",
      "properties": {
        "id": {
          "type": "string",
          "description": "The ID of the Token to retrieve"
        }
      },
      "required": [
        "id"
      ]
    }
  },
  {
    "name": "get_daos",
    "description": "Retrieve all Dao records from the DKG",
    "inputSchema": {
      "type": "object",
      "properties": {
        "limit": {
          "type": "number",
          "description": "Maximum number of records to return",
          "default": 10
        },
        "offset": {
          "type": "number",
          "description": "Number of records to skip",
          "default": 0
        }
      }
    }
  },
  {
    "name": "get_dao_by_id",
    "description": "Get a specific Dao by its ID",
    "inputSchema": {
      "type": "object",
      "properties": {
        "id": {
          "type": "string",
          "description": "The ID of the Dao to retrieve"
        }
      },
      "required": [
        "id"
      ]
    }
  }
];