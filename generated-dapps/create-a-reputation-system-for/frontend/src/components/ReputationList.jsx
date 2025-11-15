import React, { useState, useEffect } from 'react';
import { getReputations } from '../services/dkgService';

export function ReputationList() {
  const [reputations, setReputations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getReputations();
        setReputations(data);
      } catch (err) {
        setError('Failed to load reputations');
        console.error('Error fetching reputations:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading Reputations...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="reputation-list">
      <h2>Reputations</h2>
      <div className="list">
        {reputations.length === 0 ? (
          <p>No reputations found.</p>
        ) : (
          reputations.map((reputation) => (
            <div key={reputation.id} className="reputation-item card">
              <h3>Reputation #{reputation.id.slice(-6)}</h3>
              <p><strong>user:</strong> {reputation.user?.slice(0, 8)}...</p>
            <p><strong>score:</strong> {reputation.score}</p>
            <p><strong>earnedFrom:</strong> {reputation.earnedFrom}</p>
              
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