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
const RequirementAnalyzer_1 = require("./core/RequirementAnalyzer");
const CodeGenerator_1 = require("./core/CodeGenerator");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
async function testGenerator() {
    const analyzer = new RequirementAnalyzer_1.RequirementAnalyzer();
    const generator = new CodeGenerator_1.CodeGenerator();
    const testPrompt = "Build a dApp that lets users stake TRAC to vote on news article accuracy";
    console.log('🧪 Testing Code Generator...\n');
    const requirements = await analyzer.analyze(testPrompt);
    const generatedCode = generator.generate(requirements, 'NewsVerificationApp');
    console.log('✅ Code Generation Complete!');
    console.log('📁 Generated Files Structure:\n');
    // Display file structure
    Object.keys(generatedCode).forEach(category => {
        console.log(`📂 ${category.toUpperCase()}:`);
        Object.keys(generatedCode[category]).forEach(file => {
            console.log(`   📄 ${file}`);
        });
        console.log('');
    });
    // Show sample generated files
    console.log('📄 Sample Generated Files:\n');
    console.log('=== Frontend: src/App.jsx ===');
    console.log(generatedCode.frontend['src/App.jsx'].substring(0, 500) + '...\n');
    console.log('=== Frontend: package.json ===');
    console.log(generatedCode.frontend['package.json'] + '\n');
    console.log('=== Services: dkgService.js ===');
    console.log(generatedCode.frontend['src/services/dkgService.js'].substring(0, 300) + '...\n');
    // Save to actual files for testing
    const testDir = 'test-output';
    if (!fs.existsSync(testDir)) {
        fs.mkdirSync(testDir, { recursive: true });
    }
    Object.keys(generatedCode).forEach(category => {
        const categoryDir = path.join(testDir, category);
        if (!fs.existsSync(categoryDir)) {
            fs.mkdirSync(categoryDir, { recursive: true });
        }
        Object.entries(generatedCode[category]).forEach(([filePath, content]) => {
            const fullPath = path.join(categoryDir, filePath);
            const dir = path.dirname(fullPath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(fullPath, content);
        });
    });
    console.log(`💾 Test files saved to: ${testDir}/`);
    console.log('\n🎉 You can now explore the generated code structure!');
}
testGenerator();
