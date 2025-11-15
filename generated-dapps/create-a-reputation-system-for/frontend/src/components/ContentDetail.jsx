import React from 'react';

export function ContentDetail({ content }) {
  if (!content) {
    return <div>No content data provided.</div>;
  }

  return (
    <div className="content-detail">
      <h2>Content Details</h2>
      <div className="detail-content">
        
        <div className="detail-field">
          <strong>id:</strong>
          <span>{content.id}</span>
        </div>
        
        <div className="detail-field">
          <strong>createdAt:</strong>
          <span>{content.createdAt}</span>
        </div>
        
      </div>
    </div>
  );
}