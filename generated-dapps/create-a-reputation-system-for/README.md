# create-a-reputation-system-for

## Overview
AI-generated dApp built with Aegis AI Builder

## Features
- Content Management
- Reputation Management


## Data Models

### Content
- id (string) - REQUIRED
- createdAt (datetime) - REQUIRED


### Reputation
- id (string) - REQUIRED
- createdAt (datetime) - REQUIRED
- user (address) - REQUIRED
- score (number) - REQUIRED
- earnedFrom (string)


## Setup

### Frontend
```bash
cd create-a-reputation-system-for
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
- publish_content
- query_content
- publish_reputation
- query_reputation

## Smart Contracts