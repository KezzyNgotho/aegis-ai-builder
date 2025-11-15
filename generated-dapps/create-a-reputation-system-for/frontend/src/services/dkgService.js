import pkg from 'dkg.js';
const { DKG } = pkg;

class DKGService {
  constructor() {
    this.dkg = new DKG({
      endpoint: process.env.DKG_ENDPOINT || 'https://dkg-testnet.origin-trail.network',
      logLevel: 'error',
      maxNumberOfRetries: 3
    });
  }

  async getContents() {
    try {
      // TODO: Implement actual DKG query for Contents
      const query = `
        PREFIX schema: <http://schema.org/>
        SELECT ?content WHERE {
          ?content a schema:Content .
        }
      `;
      const results = await this.dkg.asset.getByQuery(query);
      return results;
    } catch (error) {
      console.error('Error fetching contents:', error);
      return [];
    }
  }

  async createContent(contentData) {
    try {
      const asset = {
        '@context': 'https://schema.org/',
        '@type': 'Content',
        ...contentData,
        createdAt: new Date().toISOString(),
        id: `content-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        tokenAmount: '0'
      });

      return result;
    } catch (error) {
      console.error('Error creating content:', error);
      throw error;
    }
  }


  async getReputations() {
    try {
      // TODO: Implement actual DKG query for Reputations
      const query = `
        PREFIX schema: <http://schema.org/>
        SELECT ?reputation WHERE {
          ?reputation a schema:Reputation .
        }
      `;
      const results = await this.dkg.asset.getByQuery(query);
      return results;
    } catch (error) {
      console.error('Error fetching reputations:', error);
      return [];
    }
  }

  async createReputation(reputationData) {
    try {
      const asset = {
        '@context': 'https://schema.org/',
        '@type': 'Reputation',
        ...reputationData,
        createdAt: new Date().toISOString(),
        id: `reputation-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        tokenAmount: '0'
      });

      return result;
    } catch (error) {
      console.error('Error creating reputation:', error);
      throw error;
    }
  }

}

export const dkgService = new DKGService();

// Export individual functions for easier imports

export const getContents = () => dkgService.getContents();
export const createContent = (data) => dkgService.createContent(data);

export const getReputations = () => dkgService.getReputations();
export const createReputation = (data) => dkgService.createReputation(data);