"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateSelector = void 0;
class TemplateSelector {
    constructor() {
        this.templates = {
            defi: {
                frontend: 'defi-frontend',
                backend: 'defi-backend',
                contracts: ['StakingPool', 'Token', 'Rewards'],
                integrations: ['DKG', 'PriceOracle']
            },
            nft: {
                frontend: 'nft-frontend',
                backend: 'nft-backend',
                contracts: ['NFTCollection', 'Marketplace'],
                integrations: ['IPFS', 'DKG']
            },
            trust: {
                frontend: 'trust-frontend',
                backend: 'trust-backend',
                contracts: ['VerificationRegistry', 'Reputation'],
                integrations: ['DKG', 'MCP']
            },
            dao: {
                frontend: 'dao-frontend',
                backend: 'dao-backend',
                contracts: ['Governance', 'Voting'],
                integrations: ['DKG']
            },
            general: {
                frontend: 'basic-frontend',
                backend: 'basic-backend',
                contracts: ['BaseContract'],
                integrations: ['DKG']
            }
        };
    }
    selectTemplates(specification) {
        const domain = specification.architecture.type;
        // Use the domain-specific templates or fallback to general
        const baseTemplates = this.templates[domain] || this.templates.general;
        // Add additional templates based on specific requirements
        const additionalTemplates = [];
        if (specification.needsAuth) {
            additionalTemplates.push('auth-system');
        }
        if (specification.needsPayments) {
            additionalTemplates.push('payment-gateway');
        }
        if (specification.needsDatabase) {
            additionalTemplates.push('database-layer');
        }
        if (specification.needsExternalApi) {
            additionalTemplates.push('api-integration');
        }
        return {
            ...baseTemplates,
            additional: additionalTemplates
        };
    }
}
exports.TemplateSelector = TemplateSelector;
