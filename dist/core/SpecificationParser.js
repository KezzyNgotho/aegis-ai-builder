"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpecificationParser = void 0;
class SpecificationParser {
    parse(prompt) {
        const requirements = {
            // Basic detection
            hasStaking: this.containsAny(prompt, ['stake', 'staking', 'deposit']),
            hasTokens: this.containsAny(prompt, ['token', 'coin', 'currency']),
            hasNFTs: this.containsAny(prompt, ['nft', 'collection', 'digital asset']),
            hasVoting: this.containsAny(prompt, ['vote', 'governance', 'proposal']),
            hasVerification: this.containsAny(prompt, ['verify', 'trust', 'authentic']),
            // Technical requirements
            needsDatabase: this.containsAny(prompt, ['store', 'save', 'database']),
            needsAuth: this.containsAny(prompt, ['login', 'user', 'account']),
            needsPayments: this.containsAny(prompt, ['pay', 'payment', 'price']),
            // Domain detection
            domain: this.detectDomain(prompt)
        };
        return requirements;
    }
    containsAny(text, terms) {
        return terms.some(term => text.toLowerCase().includes(term.toLowerCase()));
    }
    detectDomain(prompt) {
        const promptLower = prompt.toLowerCase();
        if (this.containsAny(promptLower, ['defi', 'finance', 'staking', 'yield'])) {
            return 'defi';
        }
        else if (this.containsAny(promptLower, ['nft', 'art', 'collectible', 'digital art'])) {
            return 'nft';
        }
        else if (this.containsAny(promptLower, ['dao', 'governance', 'vote', 'proposal'])) {
            return 'dao';
        }
        else if (this.containsAny(promptLower, ['trust', 'verify', 'authentic', 'fake'])) {
            return 'trust';
        }
        else {
            return 'utility';
        }
    }
}
exports.SpecificationParser = SpecificationParser;
