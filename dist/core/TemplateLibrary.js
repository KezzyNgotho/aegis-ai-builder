"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateLibrary = void 0;
class TemplateLibrary {
    constructor() {
        this.templates = [
            {
                id: 'token-curated-registry',
                name: 'Token Curated Registry',
                description: 'A registry where users stake tokens to curate and verify entries',
                keywords: ['registry', 'curate', 'token', 'stake', 'verify', 'list'],
                dataModels: [
                    {
                        name: 'Entry',
                        properties: [
                            { name: 'id', type: 'string', required: true },
                            { name: 'title', type: 'string', required: true },
                            { name: 'description', type: 'string', required: true },
                            { name: 'submitter', type: 'address', required: true },
                            { name: 'status', type: 'string', required: true },
                            { name: 'totalStake', type: 'number', required: false },
                            { name: 'createdAt', type: 'datetime', required: true }
                        ],
                        relationships: ['Vote', 'Stake']
                    },
                    {
                        name: 'Vote',
                        properties: [
                            { name: 'id', type: 'string', required: true },
                            { name: 'entryId', type: 'string', required: true },
                            { name: 'voter', type: 'address', required: true },
                            { name: 'choice', type: 'boolean', required: true },
                            { name: 'stakeAmount', type: 'number', required: true },
                            { name: 'createdAt', type: 'datetime', required: true }
                        ],
                        relationships: ['Entry']
                    }
                ],
                businessLogic: {
                    operations: ['staking', 'voting', 'curation'],
                    rules: [
                        'Users must stake tokens to vote',
                        'Entries with more positive stakes are ranked higher',
                        'Stakes can be slashed for incorrect votes'
                    ]
                },
                dkgOperations: [
                    'publish_entry',
                    'query_entries',
                    'publish_vote',
                    'query_vote_history',
                    'publish_stake',
                    'query_stake_status'
                ],
                smartContracts: ['StakingContract', 'VotingContract', 'RegistryContract'],
                mcpTools: [
                    'get_registry_entries',
                    'check_entry_status',
                    'get_entry_votes',
                    'get_stake_info'
                ],
                x402Flows: ['staking_payment']
            },
            {
                id: 'verified-reviews',
                name: 'Verified Reviews System',
                description: 'A review system where reviewers stake tokens to verify product reviews',
                keywords: ['review', 'product', 'verify', 'stake', 'reputation', 'rating'],
                dataModels: [
                    {
                        name: 'Product',
                        properties: [
                            { name: 'id', type: 'string', required: true },
                            { name: 'name', type: 'string', required: true },
                            { name: 'description', type: 'string', required: true },
                            { name: 'category', type: 'string', required: false },
                            { name: 'createdAt', type: 'datetime', required: true }
                        ],
                        relationships: ['Review']
                    },
                    {
                        name: 'Review',
                        properties: [
                            { name: 'id', type: 'string', required: true },
                            { name: 'productId', type: 'string', required: true },
                            { name: 'reviewer', type: 'address', required: true },
                            { name: 'rating', type: 'number', required: true },
                            { name: 'comment', type: 'string', required: false },
                            { name: 'stakeAmount', type: 'number', required: false },
                            { name: 'verified', type: 'boolean', required: true },
                            { name: 'createdAt', type: 'datetime', required: true }
                        ],
                        relationships: ['Product', 'Verification']
                    },
                    {
                        name: 'Verification',
                        properties: [
                            { name: 'id', type: 'string', required: true },
                            { name: 'reviewId', type: 'string', required: true },
                            { name: 'verifier', type: 'address', required: true },
                            { name: 'isAccurate', type: 'boolean', required: true },
                            { name: 'stakeAmount', type: 'number', required: true },
                            { name: 'createdAt', type: 'datetime', required: true }
                        ],
                        relationships: ['Review']
                    }
                ],
                businessLogic: {
                    operations: ['staking', 'verification', 'reputation_system'],
                    rules: [
                        'Reviewers must stake tokens to submit reviews',
                        'Other users can verify reviews by staking',
                        'Accurate reviews earn reputation and rewards',
                        'Inaccurate reviews result in stake slashing'
                    ]
                },
                dkgOperations: [
                    'publish_product',
                    'query_products',
                    'publish_review',
                    'query_reviews',
                    'publish_verification',
                    'query_review_veracity',
                    'publish_reputation_update'
                ],
                smartContracts: ['StakingContract', 'VerificationContract', 'ReputationSystem'],
                mcpTools: [
                    'get_product_reviews',
                    'check_review_veracity',
                    'get_review_consensus',
                    'get_product_rating'
                ],
                x402Flows: ['staking_payment', 'reward_distribution']
            },
            {
                id: 'reputation-oracle',
                name: 'Reputation Oracle',
                description: 'A decentralized reputation system that aggregates trust scores from multiple sources',
                keywords: ['reputation', 'trust', 'score', 'oracle', 'verify', 'credential'],
                dataModels: [
                    {
                        name: 'User',
                        properties: [
                            { name: 'id', type: 'string', required: true },
                            { name: 'address', type: 'address', required: true },
                            { name: 'reputationScore', type: 'number', required: true },
                            { name: 'createdAt', type: 'datetime', required: true }
                        ],
                        relationships: ['Credential', 'ReputationEvent']
                    },
                    {
                        name: 'Credential',
                        properties: [
                            { name: 'id', type: 'string', required: true },
                            { name: 'userId', type: 'string', required: true },
                            { name: 'issuer', type: 'address', required: true },
                            { name: 'credentialType', type: 'string', required: true },
                            { name: 'data', type: 'string', required: true },
                            { name: 'verified', type: 'boolean', required: true },
                            { name: 'createdAt', type: 'datetime', required: true }
                        ],
                        relationships: ['User']
                    },
                    {
                        name: 'ReputationEvent',
                        properties: [
                            { name: 'id', type: 'string', required: true },
                            { name: 'userId', type: 'string', required: true },
                            { name: 'eventType', type: 'string', required: true },
                            { name: 'scoreChange', type: 'number', required: true },
                            { name: 'source', type: 'string', required: true },
                            { name: 'createdAt', type: 'datetime', required: true }
                        ],
                        relationships: ['User']
                    }
                ],
                businessLogic: {
                    operations: ['reputation_system', 'verification', 'oracle_aggregation'],
                    rules: [
                        'Reputation scores aggregate from multiple sources',
                        'Verified credentials boost reputation',
                        'Negative events decrease reputation',
                        'Oracle nodes validate and aggregate scores'
                    ]
                },
                dkgOperations: [
                    'publish_credential',
                    'query_credentials',
                    'publish_reputation_event',
                    'query_reputation_scores',
                    'publish_reputation_update',
                    'query_reputation_history'
                ],
                smartContracts: ['ReputationOracle', 'CredentialRegistry'],
                mcpTools: [
                    'get_reputation_score',
                    'get_reputation_history',
                    'get_top_reputable_users',
                    'verify_credential',
                    'get_user_credentials'
                ],
                x402Flows: ['premium_data_access']
            }
        ];
    }
    /**
     * Find the best matching template based on user prompt
     */
    findBestTemplate(prompt, requirements) {
        const promptLower = prompt.toLowerCase();
        // Score each template based on keyword matches
        const scores = this.templates.map(template => {
            let score = 0;
            // Check keyword matches
            template.keywords.forEach(keyword => {
                if (promptLower.includes(keyword)) {
                    score += 2;
                }
            });
            // Check if requirements match template
            if (requirements) {
                // Check data model matches
                const templateModelNames = template.dataModels.map(m => m.name.toLowerCase());
                requirements.dataModels.forEach(model => {
                    if (templateModelNames.includes(model.name.toLowerCase())) {
                        score += 3;
                    }
                });
                // Check business logic matches
                requirements.businessLogic.operations.forEach(op => {
                    if (template.businessLogic.operations.includes(op)) {
                        score += 2;
                    }
                });
            }
            return { template, score };
        });
        // Sort by score and return best match
        scores.sort((a, b) => b.score - a.score);
        // Only return template if score is above threshold
        if (scores[0] && scores[0].score >= 3) {
            return scores[0].template;
        }
        return null;
    }
    /**
     * Get template by ID
     */
    getTemplate(id) {
        return this.templates.find(t => t.id === id);
    }
    /**
     * Get all templates
     */
    getAllTemplates() {
        return this.templates;
    }
    /**
     * Merge template with requirements
     */
    mergeTemplateWithRequirements(template, requirements) {
        // Start with template data models
        const mergedDataModels = [...template.dataModels];
        // Add any additional models from requirements that aren't in template
        requirements.dataModels.forEach(reqModel => {
            const exists = mergedDataModels.some(tm => tm.name.toLowerCase() === reqModel.name.toLowerCase());
            if (!exists) {
                mergedDataModels.push(reqModel);
            }
        });
        // Merge business logic
        const mergedOperations = [
            ...new Set([...template.businessLogic.operations, ...requirements.businessLogic.operations])
        ];
        const mergedRules = [
            ...new Set([...template.businessLogic.rules, ...requirements.businessLogic.rules])
        ];
        return {
            dataModels: mergedDataModels,
            businessLogic: {
                operations: mergedOperations,
                rules: mergedRules,
                integrations: [
                    ...new Set([...requirements.businessLogic.integrations, 'DKG', 'MCP', 'x402'])
                ]
            },
            dkgOperations: [
                ...new Set([...template.dkgOperations, ...requirements.dkgOperations])
            ],
            smartContracts: [
                ...new Set([...template.smartContracts, ...requirements.smartContracts])
            ],
            frontendComponents: requirements.frontendComponents
        };
    }
}
exports.TemplateLibrary = TemplateLibrary;
