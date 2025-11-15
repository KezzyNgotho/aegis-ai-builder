import React from 'react';

export function ReputationDetail({ reputation }) {
  if (!reputation) {
    return <div>No reputation data provided.</div>;
  }

  return (
    <div className="reputation-detail">
      <h2>Reputation Details</h2>
      <div className="detail-content">
        
        <div className="detail-field">
          <strong>id:</strong>
          <span>{reputation.id}</span>
        </div>
        
        <div className="detail-field">
          <strong>createdAt:</strong>
          <span>{reputation.createdAt}</span>
        </div>
        
        <div className="detail-field">
          <strong>user:</strong>
          <span>{reputation.user}</span>
        </div>
        
        <div className="detail-field">
          <strong>score:</strong>
          <span>{reputation.score}</span>
        </div>
        
        <div className="detail-field">
          <strong>earnedFrom:</strong>
          <span>{reputation.earnedFrom}</span>
        </div>
        
      </div>
    </div>
  );
}