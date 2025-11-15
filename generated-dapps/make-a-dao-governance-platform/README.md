# make-a-dao-governance-platform

## Overview
AI-generated dApp built with Aegis AI Builder

## Features
- Proposal Management
- Token Management
- Dao Management
- GOVERNANCE

## Data Models

### Proposal
- id (string) - REQUIRED
- createdAt (datetime) - REQUIRED
- proposer (address) - REQUIRED
- description (string) - REQUIRED
- deadline (datetime) - REQUIRED


### Token
- id (string) - REQUIRED
- createdAt (datetime) - REQUIRED


### Dao
- id (string) - REQUIRED
- createdAt (datetime) - REQUIRED


## Setup

### Frontend
```bash
cd make-a-dao-governance-platform
npm install
npm run dev
```

### Backend  
```bash
cd backend
npm install
npm run dev
```

## DKG Operations
- publish
- query
- publish_proposal
- query_proposal
- publish_token
- query_token
- publish_dao
- query_dao

## Smart Contracts