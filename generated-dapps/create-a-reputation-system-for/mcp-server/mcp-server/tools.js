export const tools = [
  {
    "name": "get_contents",
    "description": "Retrieve all Content records from the DKG",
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
    "name": "get_content_by_id",
    "description": "Get a specific Content by its ID",
    "inputSchema": {
      "type": "object",
      "properties": {
        "id": {
          "type": "string",
          "description": "The ID of the Content to retrieve"
        }
      },
      "required": [
        "id"
      ]
    }
  },
  {
    "name": "get_reputations",
    "description": "Retrieve all Reputation records from the DKG",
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
    "name": "get_reputation_by_id",
    "description": "Get a specific Reputation by its ID",
    "inputSchema": {
      "type": "object",
      "properties": {
        "id": {
          "type": "string",
          "description": "The ID of the Reputation to retrieve"
        }
      },
      "required": [
        "id"
      ]
    }
  }
];