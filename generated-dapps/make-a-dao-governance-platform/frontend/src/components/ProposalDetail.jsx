import React from 'react';

export function ProposalDetail({ proposal }) {
  if (!proposal) {
    return <div>No proposal data provided.</div>;
  }

  return (
    <div className="proposal-detail">
      <h2>Proposal Details</h2>
      <div className="detail-content">
        
        <div className="detail-field">
          <strong>id:</strong>
          <span>{proposal.id}</span>
        </div>
        
        <div className="detail-field">
          <strong>createdAt:</strong>
          <span>{proposal.createdAt}</span>
        </div>
        
        <div className="detail-field">
          <strong>proposer:</strong>
          <span>{proposal.proposer}</span>
        </div>
        
        <div className="detail-field">
          <strong>description:</strong>
          <span>{proposal.description}</span>
        </div>
        
        <div className="detail-field">
          <strong>deadline:</strong>
          <span>{proposal.deadline}</span>
        </div>
        
      </div>
    </div>
  );
}