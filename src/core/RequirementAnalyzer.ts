export interface DataModel {
    name: string;
    properties: {
      name: string;
      type: 'string' | 'number' | 'boolean' | 'address' | 'datetime';
      required: boolean;
    }[];
    relationships: string[];
  }
  
  export interface BusinessLogic {
    operations: string[];
    rules: string[];
    integrations: string[];
  }
  
  export interface DAppRequirements {
    dataModels: DataModel[];
    businessLogic: BusinessLogic;
    dkgOperations: string[];
    smartContracts: string[];
    frontendComponents: string[];
  }
  
  export class RequirementAnalyzer {
    async analyze(prompt: string): Promise<DAppRequirements> {
      console.log('🔍 Analyzing requirements from prompt:', prompt);
      
      // Step 1: Extract entities and actions
      const entities = this.extractEntities(prompt);
      const actions = this.extractActions(prompt);
      
      console.log('📊 Found entities:', entities);
      console.log('🎯 Found actions:', actions);
      
      // Step 2: Build data models from entities
      const dataModels = this.buildDataModels(entities, actions);
      
      // Step 3: Identify business logic
      const businessLogic = this.identifyBusinessLogic(actions, prompt);
      
      // Step 4: Determine DKG operations needed
      const dkgOperations = this.determineDKGOperations(dataModels, businessLogic);
      
      // Step 5: Identify smart contract needs
      const smartContracts = this.identifySmartContracts(businessLogic);
      
      // Step 6: Determine frontend components
      const frontendComponents = this.determineFrontendComponents(dataModels, businessLogic);
  
      const requirements: DAppRequirements = {
        dataModels,
        businessLogic,
        dkgOperations,
        smartContracts,
        frontendComponents
      };
  
      console.log('✅ Requirements analysis complete!');
      console.log('📋 Data Models:', dataModels.map(m => m.name));
      console.log('⚙️ Business Logic:', businessLogic.operations);
      console.log('🔗 DKG Operations:', dkgOperations);
      console.log('📜 Smart Contracts:', smartContracts);
      console.log('🎨 Frontend Components:', frontendComponents);
  
      return requirements;
    }
  
    private extractEntities(prompt: string): string[] {
        const entityPatterns = [
          /(users?|customers?|members?)/gi,
          /(articles?|posts?|content)/gi,
          /(news)/gi,
          /(products?|items?|goods)/gi,
          /(reviews?|ratings?|comments?)/gi,
          /(votes?|choices?|options?)/gi,
          /(proposals?|suggestions?)/gi,
          /(tokens?|coins?|currencies?)/gi,
          /(reputation|scores?)/gi,
          /(daos?|organizations?)/gi
        ];
      
        const entities: string[] = [];
        entityPatterns.forEach(pattern => {
          const matches = prompt.match(pattern);
          if (matches) {
            // Clean up and normalize entities
            const cleaned = matches.map(m => {
              let clean = m.toLowerCase().trim();
              // Handle special cases and normalize
              if (clean === 'news') return 'news';
              if (clean === 'reviews') return 'review'; // Normalize plural
              return clean;
            });
            entities.push(...cleaned);
          }
        });
      
        // Remove duplicates and empty strings, and normalize
        const uniqueEntities = [...new Set(entities.filter(e => e.length > 0))];
        
        // Final normalization pass
        return uniqueEntities.map(entity => {
          if (entity === 'new') return 'news'; // Fix "new" to "news"
          return entity;
        });
      }

      private extractActions(prompt: string): string[] {
        // More specific action patterns
        const actionPatterns = [
          /(stake\s+\w+)/gi,
          /(vote\s+\w+)/gi,
          /(earn\s+\w+)/gi,
          /(create\s+\w+)/gi,
          /(build\s+\w+)/gi,
          /(make\s+\w+)/gi
        ];
      
        const actions: string[] = [];
        
        // Use patterns for cleaner extraction
        actionPatterns.forEach(pattern => {
          const matches = prompt.match(pattern);
          if (matches) {
            actions.push(...matches.map(m => m.toLowerCase().trim()));
          }
        });
      
        return [...new Set(actions)];
      }
  
    private buildDataModels(entities: string[], actions: string[]): DataModel[] {
      const uniqueEntities = [...new Set(entities)]; // Remove duplicates
      const models: DataModel[] = [];
  
      uniqueEntities.forEach(entity => {
        const model: DataModel = {
          name: this.singularize(this.capitalizeFirst(entity)),
          properties: this.generatePropertiesForEntity(entity, actions),
          relationships: this.generateRelationships(entity, uniqueEntities)
        };
        models.push(model);
      });
  
      return models;
    }
  
    private generatePropertiesForEntity(entity: string, actions: string[]): any[] {
      const baseProperties = [
        { name: 'id', type: 'string', required: true },
        { name: 'createdAt', type: 'datetime', required: true }
      ];
  
      const entitySpecificProperties: any[] = [];
  
      // Add properties based on entity type and actions
      if (entity.includes('user') || entity.includes('member')) {
        entitySpecificProperties.push(
          { name: 'address', type: 'address', required: true },
          { name: 'reputation', type: 'number', required: false }
        );
      }
  
      if (entity.includes('article') || entity.includes('post') || entity.includes('news')) {
        entitySpecificProperties.push(
          { name: 'content', type: 'string', required: true },
          { name: 'author', type: 'address', required: true },
          { name: 'title', type: 'string', required: true }
        );
        if (entity.includes('news')) {
          entitySpecificProperties.push(
            { name: 'source', type: 'string', required: false },
            { name: 'category', type: 'string', required: false }
          );
        }
      }
  
      if (entity.includes('product')) {
        entitySpecificProperties.push(
          { name: 'name', type: 'string', required: true },
          { name: 'description', type: 'string', required: true },
          { name: 'price', type: 'number', required: false }
        );
      }
  
      if (entity.includes('review') || entity.includes('rating')) {
        entitySpecificProperties.push(
          { name: 'reviewer', type: 'address', required: true },
          { name: 'targetId', type: 'string', required: true },
          { name: 'rating', type: 'number', required: true },
          { name: 'comment', type: 'string', required: false }
        );
      }
  
      if (entity.includes('vote')) {
        entitySpecificProperties.push(
          { name: 'voter', type: 'address', required: true },
          { name: 'targetId', type: 'string', required: true },
          { name: 'choice', type: 'boolean', required: true },
          { name: 'stakeAmount', type: 'number', required: false }
        );
      }
  
      if (entity.includes('proposal')) {
        entitySpecificProperties.push(
          { name: 'proposer', type: 'address', required: true },
          { name: 'description', type: 'string', required: true },
          { name: 'deadline', type: 'datetime', required: true }
        );
      }
  
      if (entity.includes('reputation')) {
        entitySpecificProperties.push(
          { name: 'user', type: 'address', required: true },
          { name: 'score', type: 'number', required: true },
          { name: 'earnedFrom', type: 'string', required: false }
        );
      }
  
      return [...baseProperties, ...entitySpecificProperties];
    }
  
    private identifyBusinessLogic(actions: string[], prompt: string): BusinessLogic {
        const operations: string[] = [];
        const rules: string[] = [];
        const integrations: string[] = [];
      
        // Use Set to avoid duplicates
        const operationSet = new Set<string>();
      
        // Check actions array
        actions.forEach(action => {
          const actionStr = action.toLowerCase();
          if (actionStr.includes('stake')) {
            operationSet.add('staking');
            rules.push('Users must stake tokens to participate');
          }
      
          if (actionStr.includes('vote')) {
            operationSet.add('voting');
            rules.push('Votes are weighted by stake amount');
          }
      
          if (actionStr.includes('reward') || actionStr.includes('pay') || actionStr.includes('earn')) {
            operationSet.add('reward_distribution');
            rules.push('Rewards are proportional to contributions');
          }
        });
      
        // Also check the original prompt for business logic
        const promptLower = prompt.toLowerCase();
        if (promptLower.includes('reputation') && promptLower.includes('earn')) {
          operationSet.add('reputation_system');
          rules.push('Users earn reputation for positive contributions');
        }
      
        if (promptLower.includes('dao') || promptLower.includes('governance')) {
          operationSet.add('governance');
          rules.push('Decisions are made through community voting');
        }
      
        // Convert Set back to array
        operations.push(...operationSet);
      
        // Remove duplicate rules
        const uniqueRules = [...new Set(rules)];
      
        return { operations, rules: uniqueRules, integrations };
      }
  
    private determineDKGOperations(dataModels: DataModel[], businessLogic: BusinessLogic): string[] {
      const operations: string[] = ['publish', 'query'];
  
      dataModels.forEach(model => {
        operations.push(`publish_${model.name.toLowerCase()}`);
        operations.push(`query_${model.name.toLowerCase()}`);
      });
  
      if (businessLogic.operations.includes('voting')) {
        operations.push('query_vote_history');
        operations.push('publish_vote_result');
      }
  
      if (businessLogic.operations.includes('reputation')) {
        operations.push('query_reputation_scores');
        operations.push('publish_reputation_update');
      }
  
      return operations;
    }
  
    private identifySmartContracts(businessLogic: BusinessLogic): string[] {
      const contracts: string[] = [];
  
      if (businessLogic.operations.includes('staking')) {
        contracts.push('StakingContract');
      }
  
      if (businessLogic.operations.includes('voting')) {
        contracts.push('VotingContract');
      }
  
      if (businessLogic.operations.includes('reward_distribution')) {
        contracts.push('RewardDistribution');
      }
  
      if (businessLogic.operations.includes('reputation')) {
        contracts.push('ReputationSystem');
      }
  
      return contracts;
    }
  
    private determineFrontendComponents(dataModels: DataModel[], businessLogic: BusinessLogic): string[] {
        const components: string[] = ['Header', 'Footer', 'WalletConnector'];
    
        dataModels.forEach(model => {
          components.push(`${model.name}List`);
          components.push(`${model.name}Detail`);
          if (!model.name.toLowerCase().includes('user')) {
            components.push(`Create${model.name}`);
          }
        });
    
        if (businessLogic.operations.includes('voting')) {
          components.push('VotingInterface');
        }
    
        if (businessLogic.operations.includes('staking')) {
          components.push('StakingDashboard');
        }
    
        if (businessLogic.operations.includes('reputation_system')) {
          components.push('ReputationDashboard');
        }
    
        if (businessLogic.operations.includes('governance')) {
          components.push('GovernancePanel');
        }
    
        return components;
      }
    
      private capitalizeFirst(word: string): string {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
    
  
    private singularize(word: string): string {
      if (word.endsWith('s')) {
        return word.slice(0, -1);
      }
      return word;
    }
  
    private generateRelationships(entity: string, allEntities: string[]): string[] {
      const relationships: string[] = [];
      
      allEntities.forEach(otherEntity => {
        if (entity !== otherEntity) {
          if ((entity.includes('user') && otherEntity.includes('vote')) ||
              (entity.includes('article') && otherEntity.includes('vote')) ||
              (entity.includes('user') && otherEntity.includes('review')) ||
              (entity.includes('product') && otherEntity.includes('review'))) {
            relationships.push(this.singularize(otherEntity));
          }
        }
      });
  
      return relationships;
    }
  }