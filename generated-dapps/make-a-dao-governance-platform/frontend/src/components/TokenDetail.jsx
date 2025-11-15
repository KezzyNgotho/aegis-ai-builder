import React from 'react';

export function TokenDetail({ token }) {
  if (!token) {
    return <div>No token data provided.</div>;
  }

  return (
    <div className="token-detail">
      <h2>Token Details</h2>
      <div className="detail-content">
        
        <div className="detail-field">
          <strong>id:</strong>
          <span>{token.id}</span>
        </div>
        
        <div className="detail-field">
          <strong>createdAt:</strong>
          <span>{token.createdAt}</span>
        </div>
        
      </div>
    </div>
  );
}