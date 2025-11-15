import React, { useState, useEffect } from 'react';
import { getContents } from '../services/dkgService';

export function ContentList() {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getContents();
        setContents(data);
      } catch (err) {
        setError('Failed to load contents');
        console.error('Error fetching contents:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading Contents...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="content-list">
      <h2>Contents</h2>
      <div className="list">
        {contents.length === 0 ? (
          <p>No contents found.</p>
        ) : (
          contents.map((content) => (
            <div key={content.id} className="content-item card">
              <h3>Content #{content.id.slice(-6)}</h3>
              
              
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