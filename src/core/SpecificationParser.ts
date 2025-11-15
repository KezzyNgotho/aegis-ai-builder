export interface ParsedSpecification {
  // Basic detection
  hasStaking: boolean;
  hasTokens: boolean;
  hasNFTs: boolean;
  hasVoting: boolean;
  hasVerification: boolean;
  
  // Technical requirements
  needsDatabase: boolean;
  needsAuth: boolean;
  needsPayments: boolean;
  
  // Domain detection
  domain: string;
  
  // DKG operations
  dkgOperations: string[];
  
  // MCP tools for AI agent interaction
  mcpTools: string[];
  
  // x402 payment flows
  x402Flows: string[];
  
  // Smart contracts needed
  smartContracts: string[];
}

export class SpecificationParser {
    parse(prompt: string): ParsedSpecification {
      const promptLower = prompt.toLowerCase();
      
      const requirements: ParsedSpecification = {
        // Basic detection
        hasStaking: this.containsAny(prompt, ['stake', 'staking', 'deposit']),
        hasTokens: this.containsAny(prompt, ['token', 'coin', 'currency']),
        hasNFTs: this.containsAny(prompt, ['nft', 'collection', 'digital asset']),
        hasVoting: this.containsAny(prompt, ['vote', 'governance', 'proposal']),
        hasVerification: this.containsAny(prompt, ['verify', 'trust', 'authentic']),
        
        // Technical requirements
        needsDatabase: this.containsAny(prompt, ['store', 'save', 'database']),
        needsAuth: this.containsAny(prompt, ['login', 'user', 'account']),
        needsPayments: this.containsAny(prompt, ['pay', 'payment', 'price', 'premium', 'access']),
        
        // Domain detection
        domain: this.detectDomain(prompt),
        
        // DKG operations
        dkgOperations: this.determineDKGOperations(promptLower),
        
        // MCP tools
        mcpTools: this.determineMCPTools(promptLower),
        
        // x402 flows
        x402Flows: this.determineX402Flows(promptLower),
        
        // Smart contracts
        smartContracts: this.determineSmartContracts(promptLower)
      };
  
      return requirements;
    }
    
    private determineDKGOperations(prompt: string): string[] {
      const operations: string[] = ['publish', 'query'];
      
      if (this.containsAny(prompt, ['vote', 'voting'])) {
        operations.push('publish_vote', 'query_vote_history', 'publish_vote_result');
      }
      
      if (this.containsAny(prompt, ['article', 'news', 'content'])) {
        operations.push('publish_article', 'query_article_metadata', 'query_article_sentiment');
      }
      
      if (this.containsAny(prompt, ['review', 'rating'])) {
        operations.push('publish_review', 'query_review_veracity', 'query_review_history');
      }
      
      if (this.containsAny(prompt, ['reputation', 'score'])) {
        operations.push('publish_reputation_update', 'query_reputation_scores');
      }
      
      if (this.containsAny(prompt, ['verify', 'verification'])) {
        operations.push('publish_verification', 'query_verification_status');
      }
      
      return [...new Set(operations)];
    }
    
    private determineMCPTools(prompt: string): string[] {
      const tools: string[] = [];
      
      if (this.containsAny(prompt, ['article', 'news', 'content'])) {
        tools.push('get_article_sentiment', 'check_article_veracity', 'get_article_vote_history');
      }
      
      if (this.containsAny(prompt, ['review', 'rating'])) {
        tools.push('check_review_veracity', 'get_review_consensus', 'get_product_reviews');
      }
      
      if (this.containsAny(prompt, ['vote', 'voting'])) {
        tools.push('get_consensus_status', 'get_vote_history', 'get_vote_results');
      }
      
      if (this.containsAny(prompt, ['reputation', 'score'])) {
        tools.push('get_reputation_score', 'get_reputation_history', 'get_top_reputable_users');
      }
      
      if (this.containsAny(prompt, ['verify', 'verification'])) {
        tools.push('verify_claim', 'get_verification_status', 'get_verification_history');
      }
      
      return [...new Set(tools)];
    }
    
    private determineX402Flows(prompt: string): string[] {
      const flows: string[] = [];
      
      if (this.containsAny(prompt, ['premium', 'pay', 'payment', 'access', 'subscription'])) {
        flows.push('premium_data_access', 'subscription_payment');
      }
      
      if (this.containsAny(prompt, ['reward', 'earn', 'payment'])) {
        flows.push('reward_distribution');
      }
      
      if (this.containsAny(prompt, ['stake', 'staking'])) {
        flows.push('staking_payment');
      }
      
      return [...new Set(flows)];
    }
    
    private determineSmartContracts(prompt: string): string[] {
      const contracts: string[] = [];
      
      if (this.containsAny(prompt, ['stake', 'staking'])) {
        contracts.push('StakingContract');
      }
      
      if (this.containsAny(prompt, ['vote', 'voting'])) {
        contracts.push('VotingContract');
      }
      
      if (this.containsAny(prompt, ['reward', 'earn'])) {
        contracts.push('RewardDistribution');
      }
      
      if (this.containsAny(prompt, ['reputation', 'score'])) {
        contracts.push('ReputationSystem');
      }
      
      if (this.containsAny(prompt, ['verify', 'verification'])) {
        contracts.push('VerificationRegistry');
      }
      
      return [...new Set(contracts)];
    }
  
    private containsAny(text: string, terms: string[]): boolean {
      return terms.some(term => text.toLowerCase().includes(term.toLowerCase()));
    }
  
    private detectDomain(prompt: string): string {
      const promptLower = prompt.toLowerCase();
      
      if (this.containsAny(promptLower, ['defi', 'finance', 'staking', 'yield'])) {
        return 'defi';
      } else if (this.containsAny(promptLower, ['nft', 'art', 'collectible', 'digital art'])) {
        return 'nft';
      } else if (this.containsAny(promptLower, ['dao', 'governance', 'vote', 'proposal'])) {
        return 'dao';
      } else if (this.containsAny(promptLower, ['trust', 'verify', 'authentic', 'fake'])) {
        return 'trust';
      } else {
        return 'utility';
      }
    }
  }