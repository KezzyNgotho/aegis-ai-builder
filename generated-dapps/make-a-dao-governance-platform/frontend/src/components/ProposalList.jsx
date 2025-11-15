import React, { useState, useEffect } from 'react';
import { getProposals } from '../services/dkgService';

export function ProposalList() {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProposals();
        setProposals(data);
      } catch (err) {
        setError('Failed to load proposals');
        console.error('Error fetching proposals:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading Proposals...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="proposal-list">
      <h2>Proposals</h2>
      <div className="list">
        {proposals.length === 0 ? (
          <p>No proposals found.</p>
        ) : (
          proposals.map((proposal) => (
            <div key={proposal.id} className="proposal-item card">
              <h3>Proposal #{proposal.id.slice(-6)}</h3>
              <p><strong>proposer:</strong> {proposal.proposer?.slice(0, 8)}...</p>
            <p><strong>description:</strong> {proposal.description}</p>
            <p><strong>deadline:</strong> {proposal.deadline}</p>
              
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