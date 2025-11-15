export interface UISpecification {
    layout: string;
    components: UIComponent[];
    styles: UIStyles;
    interactions: Interaction[];
  }
  
  export interface UIComponent {
    type: string;
    id: string;
    props: any;
    children?: UIComponent[];
  }
  
  export interface UIStyles {
    colors: ColorScheme;
    typography: Typography;
    spacing: Spacing;
    layout: Layout;
  }
  
  export interface ColorScheme {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  }
  
  export interface Typography {
    fontFamily: string;
    headingSize: string;
    bodySize: string;
    fontWeight: string;
  }
  
  export interface Spacing {
    small: string;
    medium: string;
    large: string;
  }
  
  export interface Layout {
    type: 'grid' | 'flex' | 'stack';
    columns?: number;
    gap: string;
  }
  
  export interface Interaction {
    elementId: string;
    event: string;
    action: string;
  }
  
  export class UIGenerator {
    private currentUISpec: UISpecification | null = null;
  
    async generateInitialUI(description: string): Promise<UISpecification> {
      console.log('🎨 Generating UI from your description...');
      
      // Analyze the description and create UI specification
      const uiSpec = this.analyzeUIDescription(description);
      this.currentUISpec = uiSpec;
      
      return uiSpec;
    }
  
    async modifyUI(modificationPrompt: string): Promise<UISpecification> {
      if (!this.currentUISpec) {
        throw new Error('No current UI to modify');
      }
  
      console.log('🔄 Modifying UI based on your feedback...');
      
      // Apply modifications based on the prompt
      const modifiedSpec = this.applyModifications(this.currentUISpec, modificationPrompt);
      this.currentUISpec = modifiedSpec;
      
      return modifiedSpec;
    }
  
    async refineColorScheme(colorPrompt: string): Promise<UISpecification> {
      if (!this.currentUISpec) {
        throw new Error('No current UI to modify');
      }
  
      console.log('🎨 Updating colors...');
      
      const newColors = this.interpretColorPrompt(colorPrompt);
      this.currentUISpec.styles.colors = { ...this.currentUISpec.styles.colors, ...newColors };
      
      return this.currentUISpec;
    }
  
    async changeLayout(layoutPrompt: string): Promise<UISpecification> {
      if (!this.currentUISpec) {
        throw new Error('No current UI to modify');
      }
  
      console.log('📐 Changing layout...');
      
      const newLayout = this.interpretLayoutPrompt(layoutPrompt);
      this.currentUISpec.styles.layout = { ...this.currentUISpec.styles.layout, ...newLayout };
      
      return this.currentUISpec;
    }
  
    getCurrentUISpec(): UISpecification | null {
      return this.currentUISpec;
    }
  
    private analyzeUIDescription(description: string): UISpecification {
      const lowerDesc = description.toLowerCase();
      
      // Determine layout type
      let layoutType: 'grid' | 'flex' | 'stack' = 'flex';
      if (lowerDesc.includes('dashboard') || lowerDesc.includes('grid')) {
        layoutType = 'grid';
      } else if (lowerDesc.includes('card') || lowerDesc.includes('stack')) {
        layoutType = 'stack';
      }
  
      // Determine color scheme
      let colors: ColorScheme = {
        primary: '#3B82F6',
        secondary: '#1E40AF', 
        background: '#FFFFFF',
        text: '#1F2937',
        accent: '#10B981'
      };
  
      if (lowerDesc.includes('dark')) {
        colors = {
          primary: '#60A5FA',
          secondary: '#3B82F6',
          background: '#111827',
          text: '#F9FAFB',
          accent: '#10B981'
        };
      } else if (lowerDesc.includes('warm') || lowerDesc.includes('orange')) {
        colors = {
          primary: '#F59E0B',
          secondary: '#D97706',
          background: '#FFFBEB',
          text: '#78350F',
          accent: '#DC2626'
        };
      }
  
      // Generate components based on description
      const components = this.generateComponentsFromDescription(description);
  
      return {
        layout: layoutType,
        components,
        styles: {
          colors,
          typography: {
            fontFamily: "'Inter', sans-serif",
            headingSize: '2rem',
            bodySize: '1rem',
            fontWeight: '400'
          },
          spacing: {
            small: '0.5rem',
            medium: '1rem',
            large: '2rem'
          },
          layout: {
            type: layoutType,
            columns: layoutType === 'grid' ? 3 : undefined,
            gap: '1rem'
          }
        },
        interactions: this.generateInteractions(description)
      };
    }
  
    private generateComponentsFromDescription(description: string): UIComponent[] {
      const lowerDesc = description.toLowerCase();
      const components: UIComponent[] = [];
  
      // Header
      components.push({
        type: 'header',
        id: 'header',
        props: {
          title: 'My DApp',
          showNavigation: true
        }
      });
  
      // Main content based on description
      if (lowerDesc.includes('staking') || lowerDesc.includes('defi')) {
        components.push(...this.generateDeFiComponents());
      } else if (lowerDesc.includes('nft') || lowerDesc.includes('marketplace')) {
        components.push(...this.generateNFTComponents());
      } else if (lowerDesc.includes('trust') || lowerDesc.includes('verify')) {
        components.push(...this.generateTrustComponents());
      } else {
        components.push(...this.generateDefaultComponents());
      }
  
      // Footer
      components.push({
        type: 'footer',
        id: 'footer',
        props: {
          text: 'Generated by Aegis AI Builder'
        }
      });
  
      return components;
    }
  
    private generateDeFiComponents(): UIComponent[] {
      return [
        {
          type: 'card',
          id: 'staking-card',
          props: {
            title: 'Staking Dashboard',
            description: 'Stake your tokens and earn rewards'
          },
          children: [
            {
              type: 'input',
              id: 'stake-amount',
              props: {
                label: 'Amount to stake',
                type: 'number',
                placeholder: 'Enter amount'
              }
            },
            {
              type: 'button',
              id: 'stake-button',
              props: {
                text: 'Stake Tokens',
                variant: 'primary'
              }
            },
            {
              type: 'stats',
              id: 'staking-stats',
              props: {
                items: [
                  { label: 'Total Staked', value: '0' },
                  { label: 'APY', value: '5.2%' },
                  { label: 'Rewards', value: '0' }
                ]
              }
            }
          ]
        }
      ];
    }
  
    private generateNFTComponents(): UIComponent[] {
      return [
        {
          type: 'grid',
          id: 'nft-grid',
          props: {
            columns: 3
          },
          children: [
            {
              type: 'nft-card',
              id: 'nft-1',
              props: {
                title: 'NFT #1',
                image: '/placeholder-nft.jpg',
                price: '0.1 ETH'
              }
            },
            {
              type: 'nft-card', 
              id: 'nft-2',
              props: {
                title: 'NFT #2',
                image: '/placeholder-nft.jpg',
                price: '0.2 ETH'
              }
            }
          ]
        },
        {
          type: 'button',
          id: 'mint-button',
          props: {
            text: 'Mint NFT',
            variant: 'primary'
          }
        }
      ];
    }
  
    private generateTrustComponents(): UIComponent[] {
      return [
        {
          type: 'card',
          id: 'verification-card',
          props: {
            title: 'Content Verification',
            description: 'Verify content and store proofs on DKG'
          },
          children: [
            {
              type: 'input',
              id: 'content-url',
              props: {
                label: 'Content URL',
                placeholder: 'https://example.com/content'
              }
            },
            {
              type: 'button-group',
              props: {}, 
              id: 'verification-buttons',
              children: [
                {
                  type: 'button',
                  id: 'verify-true',
                  props: {
                    text: '✅ Mark as True',
                    variant: 'success'
                  }
                },
                {
                  type: 'button', 
                  id: 'verify-false',
                  props: {
                    text: '❌ Mark as False',
                    variant: 'danger'
                  }
                }
              ]
            },
            {
              type: 'trust-score',
              id: 'trust-score',
              props: {
                score: 75,
                label: 'Trust Score'
              }
            }
          ]
        }
      ];
    }
  
    private generateDefaultComponents(): UIComponent[] {
      return [
        {
          type: 'card',
          id: 'main-card',
          props: {
            title: 'Welcome to Your DApp',
            description: 'This dApp was generated by Aegis AI Builder'
          },
          children: [
            {
              type: 'button',
              id: 'action-button',
              props: {
                text: 'Get Started',
                variant: 'primary'
              }
            }
          ]
        }
      ];
    }
  
    private generateInteractions(description: string): Interaction[] {
      const lowerDesc = description.toLowerCase();
      const interactions: Interaction[] = [];
  
      if (lowerDesc.includes('staking')) {
        interactions.push(
          {
            elementId: 'stake-button',
            event: 'click',
            action: 'handleStake'
          }
        );
      } else if (lowerDesc.includes('nft')) {
        interactions.push(
          {
            elementId: 'mint-button',
            event: 'click',
            action: 'handleMint'
          }
        );
      } else if (lowerDesc.includes('trust')) {
        interactions.push(
          {
            elementId: 'verify-true',
            event: 'click',
            action: 'handleVerifyTrue'
          },
          {
            elementId: 'verify-false',
            event: 'click',
            action: 'handleVerifyFalse'
          }
        );
      }
  
      return interactions;
    }
  
    private applyModifications(spec: UISpecification, prompt: string): UISpecification {
      const lowerPrompt = prompt.toLowerCase();
      const newSpec = JSON.parse(JSON.stringify(spec)); // Deep clone
  
      // Color modifications
      if (lowerPrompt.includes('color') || lowerPrompt.includes('theme')) {
        if (lowerPrompt.includes('dark')) {
          newSpec.styles.colors = {
            primary: '#60A5FA',
            secondary: '#3B82F6',
            background: '#111827',
            text: '#F9FAFB',
            accent: '#10B981'
          };
        } else if (lowerPrompt.includes('light') || lowerPrompt.includes('bright')) {
          newSpec.styles.colors = {
            primary: '#3B82F6',
            secondary: '#1E40AF',
            background: '#FFFFFF',
            text: '#1F2937',
            accent: '#10B981'
          };
        } else if (lowerPrompt.includes('blue')) {
          newSpec.styles.colors.primary = '#2563EB';
        } else if (lowerPrompt.includes('green')) {
          newSpec.styles.colors.primary = '#059669';
        } else if (lowerPrompt.includes('purple')) {
          newSpec.styles.colors.primary = '#7C3AED';
        }
      }
  
      // Layout modifications
      if (lowerPrompt.includes('layout') || lowerPrompt.includes('arrange')) {
        if (lowerPrompt.includes('grid')) {
          newSpec.styles.layout.type = 'grid';
          newSpec.styles.layout.columns = 3;
        } else if (lowerPrompt.includes('sidebar') || lowerPrompt.includes('menu')) {
          // Add sidebar component
          newSpec.components.unshift({
            type: 'sidebar',
            id: 'sidebar',
            props: {
              items: ['Dashboard', 'Staking', 'Profile', 'Settings']
            }
          });
        }
      }
  
      // Component modifications
      if (lowerPrompt.includes('add') || lowerPrompt.includes('more')) {
        if (lowerPrompt.includes('button')) {
          newSpec.components.push({
            type: 'button',
            id: `button-${Date.now()}`,
            props: {
              text: 'New Button',
              variant: 'secondary'
            }
          });
        } else if (lowerPrompt.includes('card')) {
          newSpec.components.push({
            type: 'card',
            id: `card-${Date.now()}`,
            props: {
              title: 'New Card',
              description: 'Added based on your request'
            }
          });
        }
      }
  
      // Text modifications
      if (lowerPrompt.includes('title') || lowerPrompt.includes('name')) {
        const titleMatch = prompt.match(/"([^"]+)"/) || prompt.match(/'([^']+)'/);
        if (titleMatch) {
          const newTitle = titleMatch[1];
          const header = newSpec.components.find((c: any) => c.type === 'header');
          if (header) {
            header.props.title = newTitle;
          }
        }
      }
  
      return newSpec;
    }
  
    private interpretColorPrompt(prompt: string): Partial<ColorScheme> {
      const lowerPrompt = prompt.toLowerCase();
      const colors: Partial<ColorScheme> = {};
  
      if (lowerPrompt.includes('primary')) {
        if (lowerPrompt.includes('blue')) colors.primary = '#3B82F6';
        if (lowerPrompt.includes('red')) colors.primary = '#EF4444';
        if (lowerPrompt.includes('green')) colors.primary = '#10B981';
        if (lowerPrompt.includes('purple')) colors.primary = '#8B5CF6';
      }
  
      if (lowerPrompt.includes('background')) {
        if (lowerPrompt.includes('dark')) colors.background = '#1F2937';
        if (lowerPrompt.includes('light')) colors.background = '#F9FAFB';
        if (lowerPrompt.includes('white')) colors.background = '#FFFFFF';
      }
  
      return colors;
    }
  
    private interpretLayoutPrompt(prompt: string): Partial<Layout> {
      const lowerPrompt = prompt.toLowerCase();
      const layout: Partial<Layout> = {};
  
      if (lowerPrompt.includes('grid')) {
        layout.type = 'grid';
        const columnsMatch = prompt.match(/(\d+)\s*column/);
        layout.columns = columnsMatch ? parseInt(columnsMatch[1]) : 3;
      } else if (lowerPrompt.includes('flex')) {
        layout.type = 'flex';
      } else if (lowerPrompt.includes('stack')) {
        layout.type = 'stack';
      }
  
      if (lowerPrompt.includes('gap')) {
        const gapMatch = prompt.match(/(\d+)\s*px/);
        layout.gap = gapMatch ? `${gapMatch[1]}px` : '1rem';
      }
  
      return layout;
    }
  }