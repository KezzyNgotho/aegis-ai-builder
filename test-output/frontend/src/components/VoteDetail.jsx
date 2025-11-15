import React from 'react';

export function VoteDetail({ vote }) {
  if (!vote) {
    return <div>No vote data provided.</div>;
  }

  return (
    <div className="vote-detail">
      <h2>Vote Details</h2>
      <div className="detail-content">
        
        <div className="detail-field">
          <strong>id:</strong>
          <span>{vote.id}</span>
        </div>
        
        <div className="detail-field">
          <strong>createdAt:</strong>
          <span>{vote.createdAt}</span>
        </div>
        
        <div className="detail-field">
          <strong>voter:</strong>
          <span>{vote.voter}</span>
        </div>
        
        <div className="detail-field">
          <strong>targetId:</strong>
          <span>{vote.targetId}</span>
        </div>
        
        <div className="detail-field">
          <strong>choice:</strong>
          <span>{vote.choice}</span>
        </div>
        
        <div className="detail-field">
          <strong>stakeAmount:</strong>
          <span>{vote.stakeAmount}</span>
        </div>
        
      </div>
    </div>
  );
}