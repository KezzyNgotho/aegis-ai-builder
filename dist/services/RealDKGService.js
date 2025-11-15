"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RealDKGService = void 0;
const dkg_js_1 = require("dkg.js");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
class RealDKGService {
    constructor() {
        this.isConnected = false;
        try {
            this.dkg = new dkg_js_1.DKG({
                endpoint: process.env.DKG_ENDPOINT || 'https://dkg-testnet.origin-trail.network',
                blockchain: process.env.DKG_PUBLIC_KEY ? {
                    name: 'otp',
                    publicKey: process.env.DKG_PUBLIC_KEY,
                    privateKey: process.env.DKG_PRIVATE_KEY
                } : undefined,
                maxNumberOfRetries: 3,
                logLevel: 'error'
            });
            this.testConnection();
        }
        catch (error) {
            console.log('❌ DKG Client initialization failed:', error.message);
            this.isConnected = false;
        }
    }
    async testConnection() {
        try {
            // Simple query to test connection
            await this.dkg.asset.get('test-connection');
            this.isConnected = true;
            console.log('✅ DKG Connection: LIVE');
        }
        catch (error) {
            console.log('⚠️  DKG Connection: PUBLIC MODE (credentials not needed for testnet queries)');
            this.isConnected = false;
        }
    }
    // ... rest of your methods remain exactly the same
    async publishAsset(asset, options = {}) {
        try {
            console.log('📝 Publishing to REAL DKG...');
            // Ensure asset has required fields
            const completeAsset = {
                '@context': 'https://schema.org',
                '@type': 'CreativeWork',
                id: `aegis-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                dateCreated: new Date().toISOString(),
                datePublished: new Date().toISOString(),
                ...asset
            };
            const publishOptions = {
                visibility: 'public',
                tokenAmount: '0', // Start with 0 tokens for testing
                ...options
            };
            console.log('🔗 Connecting to DKG network...');
            const result = await this.dkg.asset.create(completeAsset, publishOptions);
            console.log('✅ SUCCESS: Published to REAL DKG!');
            console.log('   UAL:', result.UAL);
            console.log('   Asset ID:', result.assetId);
            if (result.transactionHash) {
                console.log('   Transaction:', result.transactionHash);
            }
            return {
                success: true,
                UAL: result.UAL,
                assetId: result.assetId,
                transactionHash: result.transactionHash,
                timestamp: new Date().toISOString(),
                asset: completeAsset
            };
        }
        catch (error) {
            console.log('❌ DKG Publishing Failed:', error.message);
            // Fallback: Return simulation data but indicate failure
            return {
                success: false,
                error: error.message,
                UAL: `sim:${asset.id || 'asset'}:${Date.now()}`,
                assetId: `sim-asset-${Date.now()}`,
                timestamp: new Date().toISOString(),
                fallback: true
            };
        }
    }
    async publishAsset(asset, options = {}) {
        try {
            console.log('📝 Publishing to REAL DKG...');
            // Ensure asset has required fields
            const completeAsset = {
                '@context': 'https://schema.org',
                '@type': 'CreativeWork',
                id: `aegis-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                dateCreated: new Date().toISOString(),
                datePublished: new Date().toISOString(),
                ...asset
            };
            const publishOptions = {
                visibility: 'public',
                tokenAmount: '0', // Start with 0 tokens for testing
                ...options
            };
            console.log('🔗 Connecting to DKG network...');
            const result = await this.dkg.asset.create(completeAsset, publishOptions);
            console.log('✅ SUCCESS: Published to REAL DKG!');
            console.log('   UAL:', result.UAL);
            console.log('   Asset ID:', result.assetId);
            if (result.transactionHash) {
                console.log('   Transaction:', result.transactionHash);
            }
            return {
                success: true,
                UAL: result.UAL,
                assetId: result.assetId,
                transactionHash: result.transactionHash,
                timestamp: new Date().toISOString(),
                asset: completeAsset
            };
        }
        catch (error) {
            console.log('❌ DKG Publishing Failed:', error.message);
            // Fallback: Return simulation data but indicate failure
            return {
                success: false,
                error: error.message,
                UAL: `sim:${asset.id || 'asset'}:${Date.now()}`,
                assetId: `sim-asset-${Date.now()}`,
                timestamp: new Date().toISOString(),
                fallback: true
            };
        }
    }
    async queryAssets(query) {
        try {
            console.log('🔍 Querying REAL DKG...');
            const results = await this.dkg.asset.getByQuery(query);
            console.log(`✅ Found ${results.length} assets on DKG`);
            return {
                success: true,
                results: results,
                count: results.length,
                source: 'dkg'
            };
        }
        catch (error) {
            console.log('❌ DKG Query Failed:', error.message);
            return {
                success: false,
                results: [],
                count: 0,
                error: error.message,
                source: 'none'
            };
        }
    }
    async getAsset(UAL) {
        try {
            console.log(`🔍 Fetching asset: ${UAL}`);
            const asset = await this.dkg.asset.get(UAL);
            return {
                success: true,
                asset: asset,
                source: 'dkg'
            };
        }
        catch (error) {
            console.log('❌ DKG Get Asset Failed:', error.message);
            return {
                success: false,
                asset: null,
                error: error.message
            };
        }
    }
    // Specialized methods for different dApp types
    async publishValidation(validationData) {
        const asset = {
            name: `Validation: ${validationData.contentId}`,
            description: `Content validation by ${validationData.validator}`,
            '@type': 'ClaimReview',
            validator: validationData.validator,
            contentId: validationData.contentId,
            isValid: validationData.isValid,
            validationType: validationData.type || 'general',
            confidence: validationData.confidence || 0.8,
            timestamp: new Date().toISOString(),
            network: 'neuroweb-testnet',
            generatedBy: 'Aegis AI Builder'
        };
        return this.publishAsset(asset);
    }
    async publishReputation(reputationData) {
        const asset = {
            name: `Reputation: ${reputationData.entity}`,
            description: `Reputation score for ${reputationData.entity}`,
            '@type': 'Rating',
            entity: reputationData.entity,
            entityType: reputationData.entityType || 'user',
            score: reputationData.score,
            maxScore: reputationData.maxScore || 100,
            factors: reputationData.factors || [],
            timestamp: new Date().toISOString(),
            network: 'neuroweb-testnet'
        };
        return this.publishAsset(asset);
    }
    async queryValidations(contentId) {
        const query = `
      PREFIX schema: <http://schema.org/>
      SELECT ?asset ?validator ?result ?timestamp
      WHERE {
        ?asset a schema:ClaimReview ;
               schema:name ?name ;
               schema:validator ?validator ;
               schema:isValid ?result ;
               schema:timestamp ?timestamp .
        FILTER(contains(str(?name), "${contentId}"))
      }
      ORDER BY DESC(?timestamp)
    `;
        return this.queryAssets(query);
    }
}
exports.RealDKGService = RealDKGService;
