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

  async getUsers() {
    try {
      // TODO: Implement actual DKG query for Users
      const query = `
        PREFIX schema: <http://schema.org/>
        SELECT ?user WHERE {
          ?user a schema:User .
        }
      `;
      const results = await this.dkg.asset.getByQuery(query);
      return results;
    } catch (error) {
      console.error('Error fetching users:', error);
      return [];
    }
  }

  async createUser(userData) {
    try {
      const asset = {
        '@context': 'https://schema.org/',
        '@type': 'User',
        ...userData,
        createdAt: new Date().toISOString(),
        id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        tokenAmount: '0'
      });

      return result;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }


  async getArticles() {
    try {
      // TODO: Implement actual DKG query for Articles
      const query = `
        PREFIX schema: <http://schema.org/>
        SELECT ?article WHERE {
          ?article a schema:Article .
        }
      `;
      const results = await this.dkg.asset.getByQuery(query);
      return results;
    } catch (error) {
      console.error('Error fetching articles:', error);
      return [];
    }
  }

  async createArticle(articleData) {
    try {
      const asset = {
        '@context': 'https://schema.org/',
        '@type': 'Article',
        ...articleData,
        createdAt: new Date().toISOString(),
        id: `article-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        tokenAmount: '0'
      });

      return result;
    } catch (error) {
      console.error('Error creating article:', error);
      throw error;
    }
  }


  async getNews() {
    try {
      // TODO: Implement actual DKG query for News
      const query = `
        PREFIX schema: <http://schema.org/>
        SELECT ?new WHERE {
          ?new a schema:New .
        }
      `;
      const results = await this.dkg.asset.getByQuery(query);
      return results;
    } catch (error) {
      console.error('Error fetching news:', error);
      return [];
    }
  }

  async createNew(newData) {
    try {
      const asset = {
        '@context': 'https://schema.org/',
        '@type': 'New',
        ...newData,
        createdAt: new Date().toISOString(),
        id: `new-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        tokenAmount: '0'
      });

      return result;
    } catch (error) {
      console.error('Error creating new:', error);
      throw error;
    }
  }


  async getVotes() {
    try {
      // TODO: Implement actual DKG query for Votes
      const query = `
        PREFIX schema: <http://schema.org/>
        SELECT ?vote WHERE {
          ?vote a schema:Vote .
        }
      `;
      const results = await this.dkg.asset.getByQuery(query);
      return results;
    } catch (error) {
      console.error('Error fetching votes:', error);
      return [];
    }
  }

  async createVote(voteData) {
    try {
      const asset = {
        '@context': 'https://schema.org/',
        '@type': 'Vote',
        ...voteData,
        createdAt: new Date().toISOString(),
        id: `vote-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        tokenAmount: '0'
      });

      return result;
    } catch (error) {
      console.error('Error creating vote:', error);
      throw error;
    }
  }

}

export const dkgService = new DKGService();

// Export individual functions for easier imports

export const getUsers = () => dkgService.getUsers();
export const createUser = (data) => dkgService.createUser(data);

export const getArticles = () => dkgService.getArticles();
export const createArticle = (data) => dkgService.createArticle(data);

export const getNews = () => dkgService.getNews();
export const createNew = (data) => dkgService.createNew(data);

export const getVotes = () => dkgService.getVotes();
export const createVote = (data) => dkgService.createVote(data);