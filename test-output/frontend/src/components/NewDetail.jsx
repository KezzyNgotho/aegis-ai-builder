import React from 'react';

export function NewDetail({ new }) {
  if (!new) {
    return <div>No new data provided.</div>;
  }

  return (
    <div className="new-detail">
      <h2>New Details</h2>
      <div className="detail-content">
        
        <div className="detail-field">
          <strong>id:</strong>
          <span>{new.id}</span>
        </div>
        
        <div className="detail-field">
          <strong>createdAt:</strong>
          <span>{new.createdAt}</span>
        </div>
        
        <div className="detail-field">
          <strong>content:</strong>
          <span>{new.content}</span>
        </div>
        
        <div className="detail-field">
          <strong>author:</strong>
          <span>{new.author}</span>
        </div>
        
        <div className="detail-field">
          <strong>title:</strong>
          <span>{new.title}</span>
        </div>
        
        <div className="detail-field">
          <strong>source:</strong>
          <span>{new.source}</span>
        </div>
        
        <div className="detail-field">
          <strong>category:</strong>
          <span>{new.category}</span>
        </div>
        
      </div>
    </div>
  );
}