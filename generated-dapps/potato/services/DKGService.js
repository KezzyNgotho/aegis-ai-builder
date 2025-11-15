// Real DKG Service for generated dApp
import { DKGClient } from '@origintrail/dkg-client';

export class RealDKGService {
  private dkg;

  constructor() {
    this.dkg = new DKGClient({
      endpoint: process.env.DKG_ENDPOINT || 'https://dkg-testnet.origin-trail.network',
      maxNumberOfRetries: 3
    });
  }

  async publishAsset(asset, options = {}) {
    try {
      const result = await this.dkg.asset.create(asset, {
        visibility: 'public',
        ...options
      });
      return { success: true, ...result };
    } catch (error) {
      return { success: false, error: error.message };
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