import React, { useState, useEffect } from 'react';
import { getArticles } from '../services/dkgService';

export function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getArticles();
        setArticles(data);
      } catch (err) {
        setError('Failed to load articles');
        console.error('Error fetching articles:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading Articles...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="article-list">
      <h2>Articles</h2>
      <div className="list">
        {articles.length === 0 ? (
          <p>No articles found.</p>
        ) : (
          articles.map((article) => (
            <div key={article.id} className="article-item card">
              <h3>Article #{article.id.slice(-6)}</h3>
              <p><strong>content:</strong> {article.content}</p>
            <p><strong>author:</strong> {article.author?.slice(0, 8)}...</p>
            <p><strong>title:</strong> {article.title}</p>
              
            <button 
              onClick={() => window.location.hash = 'voting'} 
              className="vote-btn"
            >
              Vote on this {model.name}
            </button>
    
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