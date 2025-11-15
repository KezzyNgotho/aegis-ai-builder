import React from 'react';

export function ArticleDetail({ article }) {
  if (!article) {
    return <div>No article data provided.</div>;
  }

  return (
    <div className="article-detail">
      <h2>Article Details</h2>
      <div className="detail-content">
        
        <div className="detail-field">
          <strong>id:</strong>
          <span>{article.id}</span>
        </div>
        
        <div className="detail-field">
          <strong>createdAt:</strong>
          <span>{article.createdAt}</span>
        </div>
        
        <div className="detail-field">
          <strong>content:</strong>
          <span>{article.content}</span>
        </div>
        
        <div className="detail-field">
          <strong>author:</strong>
          <span>{article.author}</span>
        </div>
        
        <div className="detail-field">
          <strong>title:</strong>
          <span>{article.title}</span>
        </div>
        
      </div>
    </div>
  );
}