import React, { useState, useEffect } from 'react';
import { getNews } from '../services/dkgService';

export function NewList() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getNews();
        setNews(data);
      } catch (err) {
        setError('Failed to load news');
        console.error('Error fetching news:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading News...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="new-list">
      <h2>News</h2>
      <div className="list">
        {news.length === 0 ? (
          <p>No news found.</p>
        ) : (
          news.map((new) => (
            <div key={new.id} className="new-item card">
              <h3>New #{new.id.slice(-6)}</h3>
              <p><strong>content:</strong> {new.content}</p>
            <p><strong>author:</strong> {new.author?.slice(0, 8)}...</p>
            <p><strong>title:</strong> {new.title}</p>
            <p><strong>source:</strong> {new.source}</p>
            <p><strong>category:</strong> {new.category}</p>
              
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