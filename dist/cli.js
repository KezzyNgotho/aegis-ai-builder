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
const RequirementAnalyzer_1 = require("./core/RequirementAnalyzer");
const CodeGenerator_1 = require("./core/CodeGenerator");
const FileWriter_1 = require("./core/FileWriter");
const readline = __importStar(require("readline"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class InteractiveCLI {
    constructor() {
        this.aiAgent = new AIAgent_1.AIAgent();
        this.requirementAnalyzer = new RequirementAnalyzer_1.RequirementAnalyzer();
        this.codeGenerator = new CodeGenerator_1.CodeGenerator();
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
                // Step 1: Analyze requirements using our new system
                console.log('\n🔍 Analyzing your requirements...');
                const requirements = await this.requirementAnalyzer.analyze(userPrompt);
                this.showRequirements(requirements);
                // Step 2: Confirm with user
                const shouldProceed = await this.askConfirmation('\nShould I build this dApp?');
                if (shouldProceed) {
                    // Step 3: Generate project name and output path
                    const projectName = await this.askQuestion('Project name (or press enter for auto-generated): ') ||
                        this.generateProjectName(userPrompt);
                    const outputPath = path.join(process.cwd(), 'generated-dapps', projectName);
                    // Step 4: Generate the dApp code
                    console.log('\n🚀 Generating dApp code...');
                    const generatedCode = this.codeGenerator.generate(requirements, projectName);
                    // Step 5: Save all files
                    console.log('💾 Saving files...');
                    FileWriter_1.FileWriter.writeGeneratedCode(generatedCode, outputPath);
                    console.log(`\n✅ Your dApp has been generated at: ${outputPath}`);
                    console.log(`📁 Location: ${outputPath}`);
                    // Step 6: Show next steps
                    this.showNextSteps(outputPath, projectName);
                    // Step 7: Offer to run the dApp
                    const shouldRun = await this.askConfirmation('\nWould you like to run the dApp now?');
                    if (shouldRun) {
                        await this.runGeneratedDApp(outputPath);
                    }
                    // Step 8: Offer UI refinement (simplified for now)
                    const shouldRefineUI = await this.askConfirmation('\nWould you like to customize the UI design?');
                    if (shouldRefineUI) {
                        await this.handleSimpleUIRefinement(outputPath, requirements);
                    }
                }
                console.log('\n' + '='.repeat(50) + '\n');
            }
            catch (error) {
                console.error('❌ Error:', error);
                console.error('Details:', error instanceof Error ? error.message : error);
            }
        }
        this.rl.close();
        console.log('👋 Thank you for using Aegis AI Builder!');
    }
    showRequirements(requirements) {
        console.log('\n📋 Analyzed Requirements:');
        console.log('   Data Models:', requirements.dataModels.map((m) => m.name).join(', '));
        console.log('   Business Logic:', requirements.businessLogic.operations.join(', '));
        console.log('   Smart Contracts:', requirements.smartContracts.join(', '));
        console.log('   Frontend Components:', requirements.frontendComponents.length + ' components');
        console.log('   DKG Operations:', requirements.dkgOperations.length + ' operations');
    }
    showNextSteps(outputPath, projectName) {
        console.log('\n🎯 Next Steps:');
        console.log(`   1. cd ${outputPath}/frontend`);
        console.log(`   2. npm install`);
        console.log(`   3. npm run dev`);
        console.log('\n📚 Generated Structure:');
        console.log('   📂 frontend/     - React application');
        console.log('   📂 backend/      - Express API server');
        console.log('   📂 contracts/    - Smart contracts');
        console.log('   📂 dkg/          - DKG schemas & services');
        console.log('   📄 README.md     - Setup instructions');
    }
    async runGeneratedDApp(outputPath) {
        const frontendPath = path.join(outputPath, 'frontend');
        if (fs.existsSync(frontendPath)) {
            console.log('\n🚀 Starting the dApp...');
            // Check if node_modules exists, if not, install dependencies
            const packageJsonPath = path.join(frontendPath, 'package.json');
            const nodeModulesPath = path.join(frontendPath, 'node_modules');
            if (fs.existsSync(packageJsonPath) && !fs.existsSync(nodeModulesPath)) {
                console.log('📦 Installing dependencies...');
                const { exec } = await Promise.resolve().then(() => __importStar(require('child_process')));
                return new Promise((resolve) => {
                    exec('npm install', { cwd: frontendPath }, (error, stdout, stderr) => {
                        if (error) {
                            console.log('❌ Failed to install dependencies:', error);
                            return resolve(false);
                        }
                        console.log('✅ Dependencies installed!');
                        this.startDevServer(frontendPath);
                        resolve(true);
                    });
                });
            }
            else {
                this.startDevServer(frontendPath);
                return Promise.resolve(true);
            }
        }
        else {
            console.log('❌ Frontend directory not found at:', frontendPath);
            return Promise.resolve(false);
        }
    }
    startDevServer(frontendPath) {
        console.log('🌐 Starting development server...');
        const { exec } = require('child_process');
        const devProcess = exec('npm run dev', { cwd: frontendPath }, (error, stdout, stderr) => {
            if (error) {
                console.log('❌ Failed to start dev server:', error);
                return;
            }
        });
        devProcess.stdout.on('data', (data) => {
            console.log(data.toString().trim());
        });
        devProcess.stderr.on('data', (data) => {
            console.error(data.toString().trim());
        });
        // Give user instructions
        console.log('\n💡 The dApp should open automatically in your browser.');
        console.log('   If not, visit: http://localhost:3000');
        console.log('\n   Press Ctrl+C to stop the server');
    }
    async handleSimpleUIRefinement(outputPath, requirements) {
        console.log('\n🎨 UI Customization');
        console.log('Currently available UI features:');
        console.log('   • Dark/Light theme');
        console.log('   • Color scheme changes');
        console.log('   • Layout adjustments');
        const theme = await this.askQuestion('\nChoose theme (dark/light): ') || 'light';
        const primaryColor = await this.askQuestion('Primary color (blue/green/purple): ') || 'blue';
        console.log('✅ UI preferences saved!');
        console.log('💡 You can manually customize the CSS in frontend/src/App.css');
        // Update the CSS file with theme
        this.applyThemeToCSS(outputPath, theme, primaryColor);
    }
    applyThemeToCSS(outputPath, theme, primaryColor) {
        const cssFilePath = path.join(outputPath, 'frontend', 'src', 'App.css');
        if (fs.existsSync(cssFilePath)) {
            let cssContent = fs.readFileSync(cssFilePath, 'utf8');
            // Simple theme application (you can enhance this)
            if (theme === 'dark') {
                cssContent = cssContent.replace(/background-color: #f5f5f5;/g, 'background-color: #1a1a1a;');
                cssContent = cssContent.replace(/color: #333;/g, 'color: #fff;');
            }
            // Apply primary color
            const colorMap = {
                'blue': '#667eea',
                'green': '#48bb78',
                'purple': '#9f7aea',
                'red': '#f56565'
            };
            const selectedColor = colorMap[primaryColor] || '#667eea';
            cssContent = cssContent.replace(/#667eea/g, selectedColor);
            fs.writeFileSync(cssFilePath, cssContent);
            console.log(`🎨 Applied ${theme} theme with ${primaryColor} primary color`);
        }
    }
    generateProjectName(userPrompt) {
        // Extract key words from prompt to create project name
        const words = userPrompt.toLowerCase().split(' ');
        const keyWords = words.filter(word => word.length > 3 &&
            !['build', 'create', 'make', 'dapp', 'app', 'that', 'with', 'for', 'the'].includes(word));
        if (keyWords.length > 0) {
            return keyWords.slice(0, 2).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('') + 'DApp';
        }
        return 'GeneratedDApp_' + Date.now();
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
