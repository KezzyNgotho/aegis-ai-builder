import React from 'react';

export function UserDetail({ user }) {
  if (!user) {
    return <div>No user data provided.</div>;
  }

  return (
    <div className="user-detail">
      <h2>User Details</h2>
      <div className="detail-content">
        
        <div className="detail-field">
          <strong>id:</strong>
          <span>{user.id}</span>
        </div>
        
        <div className="detail-field">
          <strong>createdAt:</strong>
          <span>{user.createdAt}</span>
        </div>
        
        <div className="detail-field">
          <strong>address:</strong>
          <span>{user.address}</span>
        </div>
        
        <div className="detail-field">
          <strong>reputation:</strong>
          <span>{user.reputation}</span>
        </div>
        
      </div>
    </div>
  );
}