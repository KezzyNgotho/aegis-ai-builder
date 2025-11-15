import React, { useState, useEffect } from 'react';
import { getVotes } from '../services/dkgService';

export function VoteList() {
  const [votes, setVotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getVotes();
        setVotes(data);
      } catch (err) {
        setError('Failed to load votes');
        console.error('Error fetching votes:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading Votes...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="vote-list">
      <h2>Votes</h2>
      <div className="list">
        {votes.length === 0 ? (
          <p>No votes found.</p>
        ) : (
          votes.map((vote) => (
            <div key={vote.id} className="vote-item card">
              <h3>Vote #{vote.id.slice(-6)}</h3>
              <p><strong>voter:</strong> {vote.voter?.slice(0, 8)}...</p>
            <p><strong>targetId:</strong> {vote.targetId}</p>
            <p><strong>choice:</strong> {vote.choice}</p>
            <p><strong>stakeAmount:</strong> {vote.stakeAmount}</p>
              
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