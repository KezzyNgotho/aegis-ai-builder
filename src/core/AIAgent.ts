import { SpecificationParser } from './SpecificationParser';
import { TemplateSelector } from './TemplateSelector';
import { CodeGenerator } from './CodeGenerator';

export interface UserPrompt {
  id: string;
  text: string;
  timestamp: Date;
  complexity: 'simple' | 'medium' | 'complex';
}


export interface DAppSpecification {
    name: string;
    description: string;
    features: string[];
    components: {
      frontend: string[];
      backend: string[];
      smartContracts: string[];
      integrations: string[];
    };
    architecture: {
      type: string;
      stack: string[];
      deployment: string[];
    };
    // Add these new properties
    needsAuth?: boolean;
    needsDatabase?: boolean;
    needsPayments?: boolean;
    needsExternalApi?: boolean;
    generatedFrom?: string;
  }

export class AIAgent {
  private specParser: SpecificationParser;
  private templateSelector: TemplateSelector;
  private codeGenerator: CodeGenerator;

  constructor() {
    this.specParser = new SpecificationParser();
    this.templateSelector = new TemplateSelector();
    this.codeGenerator = new CodeGenerator();
  }

  async processUserPrompt(userPrompt: string): Promise<DAppSpecification> {
    console.log('🤖 AI Agent analyzing your request...');
    
    // Step 1: Understand user intent
    const intent = await this.analyzeIntent(userPrompt);
    
    // Step 2: Extract requirements
    const requirements = await this.extractRequirements(userPrompt, intent);
    
    // Step 3: Generate specification
    const specification = await this.generateSpecification(requirements);
    
    return specification;
  }

  async generateDApp(specification: DAppSpecification, outputPath: string): Promise<string> {
    console.log('🏗️  Generating your dApp...');
    
    // Generate project structure
    await this.codeGenerator.generateProject(specification, outputPath);
    
    return outputPath;
  }

  async deployDApp(projectPath: string, network: string = 'testnet'): Promise<any> {
    console.log(`🚀 Deploying to ${network}...`);
    
    // This would handle the actual deployment
    const deploymentResult = await this.codeGenerator.deployProject(projectPath, network);
    
    return deploymentResult;
  }

  private async analyzeIntent(prompt: string): Promise<any> {
    // Simple intent analysis
    const promptLower = prompt.toLowerCase();
    
    if (promptLower.includes('staking') || promptLower.includes('token') || promptLower.includes('defi')) {
      return { type: 'defi', category: 'staking' };
    } else if (promptLower.includes('nft') || promptLower.includes('collection')) {
      return { type: 'nft', category: 'marketplace' };
    } else if (promptLower.includes('vote') || promptLower.includes('governance') || promptLower.includes('dao')) {
      return { type: 'dao', category: 'governance' };
    } else if (promptLower.includes('trust') || promptLower.includes('verify')) {
      return { type: 'trust', category: 'verification' };
    } else {
      return { type: 'general', category: 'utility' };
    }
  }

  private async extractRequirements(prompt: string, intent: any): Promise<any> {
    // Extract specific requirements from the prompt
    const requirements = {
      needsAuth: prompt.toLowerCase().includes('login') || prompt.toLowerCase().includes('user'),
      needsDatabase: prompt.toLowerCase().includes('store') || prompt.toLowerCase().includes('data'),
      needsPayments: prompt.toLowerCase().includes('pay') || prompt.toLowerCase().includes('token'),
      needsExternalApi: prompt.toLowerCase().includes('api') || prompt.toLowerCase().includes('integrate'),
      complexity: this.assessComplexity(prompt)
    };
    
    return { ...intent, ...requirements };
  }

  private assessComplexity(prompt: string): 'simple' | 'medium' | 'complex' {
    const wordCount = prompt.split(' ').length;
    const hasMultipleFeatures = (prompt.match(/and|with|including/g) || []).length;
    
    if (wordCount < 10 && hasMultipleFeatures === 0) return 'simple';
    if (wordCount < 20 && hasMultipleFeatures < 2) return 'medium';
    return 'complex';
  }

  private async generateSpecification(requirements: any): Promise<DAppSpecification> {
    // Generate detailed specification based on requirements
    return {
      name: this.generateProjectName(requirements),
      description: this.generateDescription(requirements),
      features: this.generateFeatures(requirements),
      components: {
        frontend: this.selectFrontendStack(requirements),
        backend: this.selectBackendStack(requirements),
        smartContracts: this.selectSmartContracts(requirements),
        integrations: this.selectIntegrations(requirements)
      },
      architecture: {
        type: requirements.type,
        stack: ['typescript', 'nodejs', 'react', 'hardhat'],
        deployment: ['neuroweb', 'ipfs', 'vercel']
      },
      // Add the requirement flags
      needsAuth: requirements.needsAuth,
      needsDatabase: requirements.needsDatabase,
      needsPayments: requirements.needsPayments,
      needsExternalApi: requirements.needsExternalApi
    };
  }
  private generateProjectName(requirements: any): string {
    const prefixes = ['Trust', 'DeFi', 'Web3', 'Crypto', 'Block'];
    const suffixes = ['App', 'DApp', 'Protocol', 'System', 'Platform'];
    const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const randomSuffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    
    return `${randomPrefix}${randomSuffix}`;
  }

  private generateDescription(requirements: any): string {
    return `A ${requirements.type} dApp for ${requirements.category} built with Aegis AI Builder`;
  }

  private generateFeatures(requirements: any): string[] {
    const baseFeatures = ['User authentication', 'Blockchain integration', 'Web3 wallet connection'];
    
    if (requirements.type === 'defi') {
      return [...baseFeatures, 'Token staking', 'Reward distribution', 'Smart contract integration'];
    } else if (requirements.type === 'nft') {
      return [...baseFeatures, 'NFT minting', 'Marketplace', 'Collection management'];
    } else if (requirements.type === 'trust') {
      return [...baseFeatures, 'Content verification', 'DKG integration', 'Trust scoring'];
    }
    
    return baseFeatures;
  }

  private selectFrontendStack(requirements: any): string[] {
    return ['React', 'TypeScript', 'Tailwind CSS', 'Web3.js'];
  }

  private selectBackendStack(requirements: any): string[] {
    return ['Node.js', 'Express', 'TypeScript', 'OriginTrail DKG'];
  }

  private selectSmartContracts(requirements: any): string[] {
    if (requirements.type === 'defi') {
      return ['StakingContract', 'TokenContract', 'RewardDistribution'];
    } else if (requirements.type === 'nft') {
      return ['NFTContract', 'MarketplaceContract'];
    } else if (requirements.type === 'trust') {
      return ['VerificationRegistry', 'ReputationSystem'];
    }
    
    return ['BaseContract'];
  }

  private selectIntegrations(requirements: any): string[] {
    const integrations = ['OriginTrail DKG', 'NeuroWeb Blockchain'];
    
    if (requirements.needsPayments) {
      integrations.push('Payment Gateway');
    }
    if (requirements.needsExternalApi) {
      integrations.push('External APIs');
    }
    
    return integrations;
  }
}