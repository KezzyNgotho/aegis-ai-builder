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

}

export const dkgService = new DKGService();

// Export individual functions for easier imports