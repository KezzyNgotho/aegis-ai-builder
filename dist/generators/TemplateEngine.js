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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateEngine = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const handlebars_1 = __importDefault(require("handlebars"));
class TemplateEngine {
    constructor(templateDir = './templates') {
        this.templateDir = templateDir;
    }
    async generateProject(context) {
        const { blueprint, outputPath } = context;
        // Create output directory
        if (!fs.existsSync(outputPath)) {
            fs.mkdirSync(outputPath, { recursive: true });
        }
        // Generate based on archetype
        await this.generateFromArchetype(blueprint.archetype, context);
        // Generate additional components
        for (const component of blueprint.components) {
            await this.generateComponent(component, context);
        }
        return outputPath;
    }
    async generateFromArchetype(archetype, context) {
        const archetypePath = path.join(this.templateDir, 'archetypes', archetype);
        if (!fs.existsSync(archetypePath)) {
            console.warn(`Archetype template not found: ${archetype}`);
            return;
        }
        await this.copyAndProcessTemplates(archetypePath, context.outputPath, context);
    }
    async generateComponent(component, context) {
        const componentPath = path.join(this.templateDir, 'components', component);
        if (!fs.existsSync(componentPath)) {
            console.warn(`Component template not found: ${component}`);
            return;
        }
        await this.copyAndProcessTemplates(componentPath, context.outputPath, context);
    }
    async copyAndProcessTemplates(sourceDir, targetDir, context) {
        const files = this.getAllFiles(sourceDir);
        for (const file of files) {
            const relativePath = path.relative(sourceDir, file);
            const targetPath = path.join(targetDir, relativePath);
            // Create directory if it doesn't exist
            const targetDirPath = path.dirname(targetPath);
            if (!fs.existsSync(targetDirPath)) {
                fs.mkdirSync(targetDirPath, { recursive: true });
            }
            // Process template file
            if (file.endsWith('.hbs')) {
                const templateContent = fs.readFileSync(file, 'utf8');
                const template = handlebars_1.default.compile(templateContent);
                const processedContent = template({
                    blueprint: context.blueprint,
                    prompt: context.userPrompt,
                    projectName: path.basename(context.outputPath)
                });
                const finalPath = targetPath.replace('.hbs', '');
                fs.writeFileSync(finalPath, processedContent);
            }
            else {
                // Copy non-template files as-is
                fs.copyFileSync(file, targetPath);
            }
        }
    }
    getAllFiles(dir) {
        const files = [];
        const items = fs.readdirSync(dir);
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            if (stat.isDirectory()) {
                files.push(...this.getAllFiles(fullPath));
            }
            else {
                files.push(fullPath);
            }
        }
        return files;
    }
    // Add this method to the TemplateEngine class
    // Add this method to the TemplateEngine class
    async createBaseStructure(outputPath, context) {
        const baseFiles = {
            'package.json': 'package.json.hbs',
            'hardhat.config.js': 'hardhat.config.js.hbs',
            '.env.example': '.env.example.hbs',
            'scripts/deploy.js': 'scripts/deploy.js.hbs'
        };
        for (const [target, source] of Object.entries(baseFiles)) {
            const sourcePath = path.join(this.templateDir, 'archetypes', context.blueprint.archetype, source);
            const targetPath = path.join(outputPath, target);
            if (fs.existsSync(sourcePath)) {
                await this.processTemplate(sourcePath, targetPath, context);
            }
        }
    }
    async processTemplate(sourcePath, targetPath, context) {
        const templateContent = fs.readFileSync(sourcePath, 'utf8');
        const template = handlebars_1.default.compile(templateContent);
        const processedContent = template({
            blueprint: context.blueprint,
            prompt: context.userPrompt,
            projectName: path.basename(context.outputPath)
        });
        fs.writeFileSync(targetPath, processedContent);
    }
}
exports.TemplateEngine = TemplateEngine;
