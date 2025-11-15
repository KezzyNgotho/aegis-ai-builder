#!/usr/bin/env node

import { AIAgent } from './core/AIAgent';
import { UIGenerator } from './core/UIGenerator';
import { UIRenderer } from './core/UIRenderer';
import * as readline from 'readline';
import * as path from 'path';
import * as fs from 'fs';

class InteractiveCLI {
  private aiAgent: AIAgent;
  private rl: readline.Interface;

  constructor() {
    this.aiAgent = new AIAgent();
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  async start() {
    console.log('🤖 Welcome to Aegis AI Builder!');
    console.log('================================\n');
    console.log('I can build full-stack dApps from your descriptions.');
    console.log('Tell me what you want to build...\n');

    await this.mainLoop();
  }

  private async mainLoop() {
    while (true) {
      const userPrompt = await this.askQuestion('Describe your dApp: ');
      
      if (userPrompt.toLowerCase() === 'exit' || userPrompt.toLowerCase() === 'quit') {
        break;
      }

      if (userPrompt.trim() === '') {
        continue;
      }

      try {
        // Step 1: Analyze and generate specification
        console.log('\n🔍 Analyzing your requirements...');
        const specification = await this.aiAgent.processUserPrompt(userPrompt);
        
        this.showSpecification(specification);
        
        // Step 2: Confirm with user
        const shouldProceed = await this.askConfirmation('\nShould I build this dApp?');
        
        if (shouldProceed) {
          // Step 3: Generate the dApp
          const projectName = await this.askQuestion('Project name (or press enter for auto-generated): ') || specification.name;
          const outputPath = path.join(process.cwd(), 'generated-dapps', projectName);
          
          await this.aiAgent.generateDApp(specification, outputPath);
          
          console.log(`\n✅ Your dApp has been generated at: ${outputPath}`);
          console.log(`📁 Location: ${outputPath}`);
          
          // Step 4: Interactive UI Refinement
          const shouldRefineUI = await this.askConfirmation('\nWould you like to customize the UI design?');
          
          if (shouldRefineUI) {
            await this.handleUIRefinement(outputPath, specification);
          }
          
          // Step 5: Offer deployment
          const shouldDeploy = await this.askConfirmation('\nWould you like to deploy it now?');
          
          if (shouldDeploy) {
            const deploymentResult = await this.aiAgent.deployDApp(outputPath, 'testnet');
            console.log('🎉 Deployment simulation complete!');
            console.log('💡 Check deployment-info.json for details');
          } else {
            console.log('💡 You can deploy later with: cd ' + outputPath + ' && npm run deploy:testnet');
          }
        }
        
        console.log('\n' + '='.repeat(50) + '\n');
        
      } catch (error) {
        console.error('❌ Error:', error);
      }
    }
    
    this.rl.close();
    console.log('👋 Thank you for using Aegis AI Builder!');
  }

  private async handleUIRefinement(outputPath: string, specification: any): Promise<void> {
    const uiGenerator = new UIGenerator();
    const uiRenderer = new UIRenderer();
    
    console.log('\n🎨 Let\'s design your UI!');
    console.log('You can refine the UI until you\'re satisfied.');
    
    let currentUISpec = await uiGenerator.generateInitialUI(specification.description);
    let satisfied = false;
    
    while (!satisfied) {
      // Generate and show preview
      const html = uiRenderer.generateHTML(currentUISpec);
      const uiPreviewPath = path.join(outputPath, 'ui-preview.html');
      fs.writeFileSync(uiPreviewPath, html);
      
      console.log('\n✅ UI Preview generated!');
      console.log(`📁 Preview: ${uiPreviewPath}`);
      console.log('\nCurrent UI Features:');
      console.log(`   Colors: ${currentUISpec.styles.colors.primary} primary, ${currentUISpec.styles.colors.background} background`);
      console.log(`   Layout: ${currentUISpec.styles.layout.type}`);
      console.log(`   Components: ${currentUISpec.components.length} components`);
      
      const modification = await this.askQuestion('\nHow would you like to modify the UI? (or type "done" if satisfied): ');
      
      if (modification.toLowerCase() === 'done') {
        satisfied = true;
        // Save final UI
        const finalHtml = uiRenderer.generateHTML(currentUISpec);
        const publicDir = path.join(outputPath, 'public');
        if (!fs.existsSync(publicDir)) {
          fs.mkdirSync(publicDir, { recursive: true });
        }
        fs.writeFileSync(path.join(publicDir, 'index.html'), finalHtml);
        console.log('✅ Final UI saved!');
      } else {
        try {
          currentUISpec = await uiGenerator.modifyUI(modification);
          console.log('🔄 UI updated!');
        } catch (error) {
          console.log('❌ Could not apply modification:', error);
        }
      }
    }
  }

  private showSpecification(spec: any) {
    console.log('\n📋 Generated Specification:');
    console.log('   Name:', spec.name);
    console.log('   Description:', spec.description);
    console.log('\n   Features:');
    spec.features.forEach((feature: string) => {
      console.log('     •', feature);
    });
    console.log('\n   Architecture:', spec.architecture.type);
    console.log('   Stack:', spec.architecture.stack.join(', '));
  }

  private askQuestion(question: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(question, resolve);
    });
  }

  private askConfirmation(question: string): Promise<boolean> {
    return new Promise((resolve) => {
      this.rl.question(question + ' (y/n) ', (answer) => {
        resolve(answer.toLowerCase().startsWith('y'));
      });
    });
  }
}

// Start the interactive CLI
new InteractiveCLI().start().catch(console.error);