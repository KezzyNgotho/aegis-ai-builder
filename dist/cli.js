#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const AIAgent_1 = require("./core/AIAgent");
const UIGenerator_1 = require("./core/UIGenerator");
const UIRenderer_1 = require("./core/UIRenderer");
const readline = __importStar(require("readline"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class InteractiveCLI {
    constructor() {
        this.aiAgent = new AIAgent_1.AIAgent();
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
    async mainLoop() {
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
                    }
                    else {
                        console.log('💡 You can deploy later with: cd ' + outputPath + ' && npm run deploy:testnet');
                    }
                }
                console.log('\n' + '='.repeat(50) + '\n');
            }
            catch (error) {
                console.error('❌ Error:', error);
            }
        }
        this.rl.close();
        console.log('👋 Thank you for using Aegis AI Builder!');
    }
    async handleUIRefinement(outputPath, specification) {
        const uiGenerator = new UIGenerator_1.UIGenerator();
        const uiRenderer = new UIRenderer_1.UIRenderer();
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
            }
            else {
                try {
                    currentUISpec = await uiGenerator.modifyUI(modification);
                    console.log('🔄 UI updated!');
                }
                catch (error) {
                    console.log('❌ Could not apply modification:', error);
                }
            }
        }
    }
    showSpecification(spec) {
        console.log('\n📋 Generated Specification:');
        console.log('   Name:', spec.name);
        console.log('   Description:', spec.description);
        console.log('\n   Features:');
        spec.features.forEach((feature) => {
            console.log('     •', feature);
        });
        console.log('\n   Architecture:', spec.architecture.type);
        console.log('   Stack:', spec.architecture.stack.join(', '));
    }
    askQuestion(question) {
        return new Promise((resolve) => {
            this.rl.question(question, resolve);
        });
    }
    askConfirmation(question) {
        return new Promise((resolve) => {
            this.rl.question(question + ' (y/n) ', (answer) => {
                resolve(answer.toLowerCase().startsWith('y'));
            });
        });
    }
}
// Start the interactive CLI
new InteractiveCLI().start().catch(console.error);
