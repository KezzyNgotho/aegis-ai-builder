"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpecParser = void 0;
class SpecParser {
    constructor() {
        this.archetypeKeywords = {
            'token-curated-registry': ['stake', 'validate', 'expert', 'curate', 'registry'],
            'reputation-oracle': ['reputation', 'score', 'rank', 'trust', 'oracle'],
            'verified-reviews': ['review', 'verify', 'purchase', 'product', 'authentic'],
            'community-notes': ['fact-check', 'community', 'note', 'misinformation', 'flag']
        };
        this.componentKeywords = {
            'staking-pool': ['stake', 'deposit', 'bond', 'slash'],
            'voting-mechanism': ['vote', 'consensus', 'approve', 'reject'],
            'content-submission': ['submit', 'post', 'upload', 'content'],
            'reputation-system': ['reputation', 'score', 'rank', 'trust-score']
        };
    }
    parsePrompt(userPrompt) {
        const lowercasePrompt = userPrompt.toLowerCase();
        // Determine archetype
        const archetype = this.determineArchetype(lowercasePrompt);
        // Identify components
        const components = this.identifyComponents(lowercasePrompt);
        // Map to DKG operations
        const dkgOperations = this.mapToDKGOperations(archetype, components);
        // Map to MCP tools
        const mcpTools = this.mapToMCPTools(archetype, components);
        // Map to x402 flows
        const x402Flows = this.mapToX402Flows(lowercasePrompt);
        // Determine contracts needed
        const contracts = this.determineContracts(archetype, components);
        return {
            archetype,
            components,
            dkgOperations,
            mcpTools,
            x402Flows,
            contracts,
            frontendComponents: this.determineFrontendComponents(components)
        };
    }
    determineArchetype(prompt) {
        for (const [archetype, keywords] of Object.entries(this.archetypeKeywords)) {
            if (keywords.some(keyword => prompt.includes(keyword))) {
                return archetype;
            }
        }
        return 'token-curated-registry'; // default
    }
    identifyComponents(prompt) {
        const components = [];
        for (const [component, keywords] of Object.entries(this.componentKeywords)) {
            if (keywords.some(keyword => prompt.includes(keyword))) {
                components.push(component);
            }
        }
        return components.length > 0 ? components : ['staking-pool', 'voting-mechanism'];
    }
    mapToDKGOperations(archetype, components) {
        const operations = [];
        if (components.includes('content-submission')) {
            operations.push('publish_content_metadata');
        }
        if (components.includes('voting-mechanism')) {
            operations.push('publish_vote_result');
        }
        if (components.includes('staking-pool')) {
            operations.push('publish_staking_event');
        }
        return operations;
    }
    mapToMCPTools(archetype, components) {
        const tools = [];
        if (components.includes('content-submission')) {
            tools.push('check_content_veracity');
        }
        if (components.includes('voting-mechanism')) {
            tools.push('get_consensus_status');
        }
        if (components.includes('reputation-system')) {
            tools.push('get_reputation_score');
        }
        return tools;
    }
    mapToX402Flows(prompt) {
        const flows = [];
        if (prompt.includes('pay') || prompt.includes('premium') || prompt.includes('access')) {
            flows.push('premium_data_access');
        }
        return flows;
    }
    determineContracts(archetype, components) {
        const contracts = [];
        if (components.includes('staking-pool')) {
            contracts.push('StakingContract');
        }
        if (components.includes('voting-mechanism')) {
            contracts.push('VotingContract');
        }
        return contracts;
    }
    determineFrontendComponents(components) {
        const frontend = [];
        if (components.includes('staking-pool')) {
            frontend.push('StakeModal', 'StakingDashboard');
        }
        if (components.includes('voting-mechanism')) {
            frontend.push('VotingInterface', 'ResultsDisplay');
        }
        if (components.includes('content-submission')) {
            frontend.push('ContentSubmissionForm');
        }
        return frontend;
    }
}
exports.SpecParser = SpecParser;
