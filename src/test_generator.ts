import { RequirementAnalyzer } from './core/RequirementAnalyzer';
import { CodeGenerator } from './core/CodeGenerator';
import * as fs from 'fs';
import * as path from 'path';

async function testGenerator() {
  const analyzer = new RequirementAnalyzer();
  const generator = new CodeGenerator();

  const testPrompt = "Build a dApp that lets users stake TRAC to vote on news article accuracy";
  
  console.log('🧪 Testing Code Generator...\n');
  const requirements = await analyzer.analyze(testPrompt);
  const generatedCode = generator.generate(requirements, 'NewsVerificationApp');

  console.log('✅ Code Generation Complete!');
  console.log('📁 Generated Files Structure:\n');
  
  // Display file structure
  Object.keys(generatedCode).forEach(category => {
    console.log(`📂 ${category.toUpperCase()}:`);
    Object.keys(generatedCode[category as keyof typeof generatedCode]).forEach(file => {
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

    Object.entries(generatedCode[category as keyof typeof generatedCode]).forEach(([filePath, content]) => {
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