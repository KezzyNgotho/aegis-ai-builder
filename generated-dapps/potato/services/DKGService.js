import pkg from 'dkg.js';
const { DKG } = pkg;

export class ReaDKGService {
  constructor() {
    this.dkg = null;
    this.isConnected = false;
    
    try {
      this.dkg = new DKG({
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
    } catch (error) {
      console.log('DKG Client initialization failed:', error.message);
      this.isConnected = false;
    }
  }


  async queryAssets(query) {
    try {
      const results = await this.dkg.asset.getByQuery(query);
      return { success: true, results };
    } catch (error) {
      return { success: false, error: error.message, results: [] };
    }
  }
}