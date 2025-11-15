# Aegis AI Builder - DKG Studio

An AI agent that understands the entire OriginTrail stack (DKG, MCP, x402, NeuroWeb) and can generate, test, and deploy complete dApps through natural language prompts.

## 🎯 Vision

Transform natural language descriptions into fully functional OriginTrail dApps with:
- **Smart Contracts** (Solidity)
- **Frontend** (React)
- **Backend** (Node.js/Express)
- **DKG Integration** (Knowledge Asset publishing/querying)
- **MCP Server** (AI agent interaction tools)
- **x402 Integration** (Payment flows for premium features)
- **Deployment Scripts** (One-click NeuroWeb/testnet deployment)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- TypeScript

### Installation

```bash
npm install
npm run build
```

### CLI Usage

```bash
# Interactive mode
npm run dev

# Or use the compiled version
npm start
```

### Web Interface

```bash
# Terminal 1: Start the API server
npm run web:server

# Terminal 2: Start the web interface
npm run web:dev
```

Then open http://localhost:5173 in your browser.

## 💡 Example Usage

### Example 1: Voting dApp with Staking

**Input:**
```
Create a dApp that lets users stake TRAC to vote on the accuracy of news articles, 
with rewards for correct votes and slashing for wrong ones.
```

**Output:**
- ✅ Solidity smart contracts (StakingContract, VotingContract)
- ✅ React frontend with wallet connectivity
- ✅ DKG integration for publishing votes as Knowledge Assets
- ✅ MCP server with tools: `get_article_sentiment`, `check_article_veracity`, `get_vote_results`
- ✅ x402 integration for staking payments
- ✅ Deployment scripts for NeuroWeb testnet

### Example 2: Verified Reviews System

**Input:**
```
Build a product review system where reviewers stake tokens to verify reviews, 
with reputation points for accurate reviews.
```

**Output:**
- ✅ Matches "verified-reviews" template
- ✅ Product, Review, Verification data models
- ✅ Staking and reputation smart contracts
- ✅ MCP tools for checking review veracity
- ✅ x402 flows for staking and rewards

## 🏗️ Architecture

### Core Components

1. **SpecificationParser** - Extracts requirements from natural language
   - Detects DKG operations
   - Identifies MCP tools needed
   - Determines x402 payment flows
   - Identifies smart contracts

2. **RequirementAnalyzer** - Analyzes prompt to build data models and business logic
   - Extracts entities (User, Article, Vote, etc.)
   - Identifies actions (stake, vote, verify, etc.)
   - Builds data models with properties
   - Determines business logic operations

3. **TemplateLibrary** - Pre-built templates for common patterns
   - `token-curated-registry` - Registry with token staking
   - `verified-reviews` - Review system with verification
   - `reputation-oracle` - Decentralized reputation system

4. **CodeGenerator** - Generates all code components
   - Frontend (React components, services)
   - Backend (Express API, DKG service)
   - Smart Contracts (Solidity)
   - DKG schemas
   - MCP Server (if needed)
   - x402 Integration (if needed)
   - Deployment scripts

5. **MCPServerGenerator** - Creates MCP server for AI agent interaction
   - Generates tools based on data models
   - Creates handlers for DKG queries
   - Exposes standardized API for AI agents

6. **X402IntegrationGenerator** - Payment gateway integration
   - Premium data access flows
   - Subscription payments
   - Reward distribution
   - Staking payments

7. **DeploymentGenerator** - One-click deployment
   - NeuroWeb testnet/mainnet deployment
   - Frontend hosting (Vercel/Netlify/IPFS)
   - Backend deployment (Railway/Heroku)

## 📚 Template Library

### Token Curated Registry
- Users stake tokens to curate entries
- Voting mechanism with stake weighting
- Slashing for incorrect votes

### Verified Reviews
- Reviewers stake to submit reviews
- Other users verify reviews
- Reputation system for accurate reviewers

### Reputation Oracle
- Aggregates trust scores from multiple sources
- Credential verification
- Oracle-based reputation calculation

## 🔧 Configuration

### Environment Variables

```bash
# DKG Configuration
DKG_ENDPOINT=https://dkg-testnet.origin-trail.network
DKG_PUBLIC_KEY=your_public_key
DKG_PRIVATE_KEY=your_private_key

# Network
NEUROWEB_RPC_URL=https://rpc-testnet.neuroweb.ai

# API Server
PORT=3001
VITE_API_URL=http://localhost:3001
```

## 📁 Project Structure

```
aegis-ai-builder/
├── src/
│   ├── core/
│   │   ├── AIAgent.ts           # Main AI agent orchestrator
│   │   ├── SpecificationParser.ts # Parses natural language
│   │   ├── RequirementAnalyzer.ts # Analyzes requirements
│   │   ├── CodeGenerator.ts      # Generates all code
│   │   ├── TemplateLibrary.ts    # Template system
│   │   ├── MCPServerGenerator.ts # MCP server generation
│   │   ├── X402IntegrationGenerator.ts # x402 integration
│   │   ├── DeploymentGenerator.ts # Deployment scripts
│   │   └── FileWriter.ts         # File system operations
│   ├── web-interface/           # React web UI
│   │   ├── server.ts            # API server
│   │   └── src/
│   │       └── components/
│   └── cli.ts                    # CLI interface
├── templates/                    # Template files
├── generated-dapps/             # Output directory
└── package.json
```

## 🎨 Features

### ✅ Implemented

- [x] Natural language to specification parsing
- [x] Requirement analysis and data model generation
- [x] Template library (3 pre-built templates)
- [x] Frontend code generation (React)
- [x] Backend code generation (Node.js/Express)
- [x] Smart contract generation (Solidity)
- [x] DKG integration code
- [x] MCP server generation
- [x] x402 payment integration
- [x] Deployment scripts
- [x] Web interface with real-time generation
- [x] Code preview and file explorer

### 🚧 Future Enhancements

- [ ] LLM integration for better requirement understanding
- [ ] More template types
- [ ] Real-time code editing
- [ ] Test generation
- [ ] Documentation generation
- [ ] Multi-chain support

## 🤝 Contributing

This is a hackathon MVP. Contributions welcome!

## 📄 License

MIT

## 🙏 Acknowledgments

Built for the OriginTrail ecosystem to accelerate dApp development on DKG, MCP, x402, and NeuroWeb.

---

**Built with ❤️ for the OriginTrail community**

