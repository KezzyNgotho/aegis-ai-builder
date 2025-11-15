# NewsVerificationApp

## Overview
AI-generated dApp built with Aegis AI Builder

## Features
- User Management
- Article Management
- New Management
- Vote Management
- STAKING
- VOTING

## Data Models

### User
- id (string) - REQUIRED
- createdAt (datetime) - REQUIRED
- address (address) - REQUIRED
- reputation (number)


### Article
- id (string) - REQUIRED
- createdAt (datetime) - REQUIRED
- content (string) - REQUIRED
- author (address) - REQUIRED
- title (string) - REQUIRED


### New
- id (string) - REQUIRED
- createdAt (datetime) - REQUIRED
- content (string) - REQUIRED
- author (address) - REQUIRED
- title (string) - REQUIRED
- source (string)
- category (string)


### Vote
- id (string) - REQUIRED
- createdAt (datetime) - REQUIRED
- voter (address) - REQUIRED
- targetId (string) - REQUIRED
- choice (boolean) - REQUIRED
- stakeAmount (number)


## Setup

### Frontend
```bash
cd NewsVerificationApp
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
- publish_user
- query_user
- publish_article
- query_article
- publish_new
- query_new
- publish_vote
- query_vote
- query_vote_history
- publish_vote_result

## Smart Contracts
- StakingContract
- VotingContract