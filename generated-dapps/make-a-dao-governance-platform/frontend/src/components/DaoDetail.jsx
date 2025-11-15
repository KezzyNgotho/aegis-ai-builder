import React from 'react';

export function DaoDetail({ dao }) {
  if (!dao) {
    return <div>No dao data provided.</div>;
  }

  return (
    <div className="dao-detail">
      <h2>Dao Details</h2>
      <div className="detail-content">
        
        <div className="detail-field">
          <strong>id:</strong>
          <span>{dao.id}</span>
        </div>
        
        <div className="detail-field">
          <strong>createdAt:</strong>
          <span>{dao.createdAt}</span>
        </div>
        
      </div>
    </div>
  );
}