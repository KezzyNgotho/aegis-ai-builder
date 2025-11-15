import * as fs from 'fs';
import * as path from 'path';
import { GeneratedCode } from './CodeGenerator';

export class FileWriter {
  static writeGeneratedCode(generatedCode: GeneratedCode, outputDir: string) {
    console.log('💾 Saving generated files...');
    
    // Write frontend files
    this.writeCategoryFiles(generatedCode.frontend, path.join(outputDir, 'frontend'), 'frontend');
    
    // Write backend files
    this.writeCategoryFiles(generatedCode.backend, path.join(outputDir, 'backend'), 'backend');
    
    // Write contracts files
    this.writeCategoryFiles(generatedCode.contracts, path.join(outputDir, 'contracts'), 'contracts');
    
    // Write DKG files
    this.writeCategoryFiles(generatedCode.dkg, path.join(outputDir, 'dkg'), 'dkg');
    
    // Write MCP server files (if exists)
    if (generatedCode.mcp) {
      this.writeCategoryFiles(generatedCode.mcp, path.join(outputDir, 'mcp-server'), 'mcp-server');
    }
    
    // Write x402 integration files (if exists)
    if (generatedCode.x402) {
      this.writeCategoryFiles(generatedCode.x402, path.join(outputDir, 'x402'), 'x402');
    }
    
    // Write deployment files (if exists)
    if (generatedCode.deployment) {
      this.writeCategoryFiles(generatedCode.deployment, path.join(outputDir, 'deploy'), 'deploy');
    }
    
    // Write config files
    this.writeCategoryFiles(generatedCode.config, outputDir, 'config');
    
    console.log(`🎉 All files saved to: ${outputDir}`);
  }
  
  private static writeCategoryFiles(files: { [filePath: string]: string }, baseDir: string, categoryName: string) {
    if (!files || Object.keys(files).length === 0) {
      return;
    }
    
    Object.entries(files).forEach(([filePath, content]) => {
      const fullPath = path.join(baseDir, filePath);
      const dir = path.dirname(fullPath);
      
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      
      fs.writeFileSync(fullPath, content as string);
      console.log(`   ✅ ${categoryName}/${filePath}`);
    });
  }
}