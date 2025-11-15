import React, { useState, useEffect } from 'react';
import { getTokens } from '../services/dkgService';

export function TokenList() {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getTokens();
        setTokens(data);
      } catch (err) {
        setError('Failed to load tokens');
        console.error('Error fetching tokens:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading Tokens...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="token-list">
      <h2>Tokens</h2>
      <div className="list">
        {tokens.length === 0 ? (
          <p>No tokens found.</p>
        ) : (
          tokens.map((token) => (
            <div key={token.id} className="token-item card">
              <h3>Token #{token.id.slice(-6)}</h3>
              
              
              <div className="item-actions">
                <button className="view-btn">View Details</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}