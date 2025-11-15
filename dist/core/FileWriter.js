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
exports.FileWriter = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
class FileWriter {
    static writeGeneratedCode(generatedCode, outputDir) {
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
    static writeCategoryFiles(files, baseDir, categoryName) {
        if (!files || Object.keys(files).length === 0) {
            return;
        }
        Object.entries(files).forEach(([filePath, content]) => {
            const fullPath = path.join(baseDir, filePath);
            const dir = path.dirname(fullPath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(fullPath, content);
            console.log(`   ✅ ${categoryName}/${filePath}`);
        });
    }
}
exports.FileWriter = FileWriter;
