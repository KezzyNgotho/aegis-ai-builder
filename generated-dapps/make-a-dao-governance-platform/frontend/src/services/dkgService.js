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

  async getProposals() {
    try {
      // TODO: Implement actual DKG query for Proposals
      const query = `
        PREFIX schema: <http://schema.org/>
        SELECT ?proposal WHERE {
          ?proposal a schema:Proposal .
        }
      `;
      const results = await this.dkg.asset.getByQuery(query);
      return results;
    } catch (error) {
      console.error('Error fetching proposals:', error);
      return [];
    }
  }

  async createProposal(proposalData) {
    try {
      const asset = {
        '@context': 'https://schema.org/',
        '@type': 'Proposal',
        ...proposalData,
        createdAt: new Date().toISOString(),
        id: `proposal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        tokenAmount: '0'
      });

      return result;
    } catch (error) {
      console.error('Error creating proposal:', error);
      throw error;
    }
  }


  async getTokens() {
    try {
      // TODO: Implement actual DKG query for Tokens
      const query = `
        PREFIX schema: <http://schema.org/>
        SELECT ?token WHERE {
          ?token a schema:Token .
        }
      `;
      const results = await this.dkg.asset.getByQuery(query);
      return results;
    } catch (error) {
      console.error('Error fetching tokens:', error);
      return [];
    }
  }

  async createToken(tokenData) {
    try {
      const asset = {
        '@context': 'https://schema.org/',
        '@type': 'Token',
        ...tokenData,
        createdAt: new Date().toISOString(),
        id: `token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        tokenAmount: '0'
      });

      return result;
    } catch (error) {
      console.error('Error creating token:', error);
      throw error;
    }
  }


  async getDaos() {
    try {
      // TODO: Implement actual DKG query for Daos
      const query = `
        PREFIX schema: <http://schema.org/>
        SELECT ?dao WHERE {
          ?dao a schema:Dao .
        }
      `;
      const results = await this.dkg.asset.getByQuery(query);
      return results;
    } catch (error) {
      console.error('Error fetching daos:', error);
      return [];
    }
  }

  async createDao(daoData) {
    try {
      const asset = {
        '@context': 'https://schema.org/',
        '@type': 'Dao',
        ...daoData,
        createdAt: new Date().toISOString(),
        id: `dao-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        tokenAmount: '0'
      });

      return result;
    } catch (error) {
      console.error('Error creating dao:', error);
      throw error;
    }
  }

}

export const dkgService = new DKGService();

// Export individual functions for easier imports

export const getProposals = () => dkgService.getProposals();
export const createProposal = (data) => dkgService.createProposal(data);

export const getTokens = () => dkgService.getTokens();
export const createToken = (data) => dkgService.createToken(data);

export const getDaos = () => dkgService.getDaos();
export const createDao = (data) => dkgService.createDao(data);