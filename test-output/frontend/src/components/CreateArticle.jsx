import React, { useState } from 'react';
import { createArticle } from '../services/dkgService';

export function CreateArticle() {
  const [formData, setFormData] = useState({
    content: '',
    author: '',
    title: ''
    , stakeAmount: 0
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await createArticle(formData);
      setMessage('✅ Article created successfully!');
      setFormData({
        content: '',
        author: '',
        title: ''
        , stakeAmount: 0
      });
    } catch (error) {
      setMessage('❌ Failed to create article');
      console.error('Error creating article:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-article">
      <h2>Create New Article</h2>
      <form onSubmit={handleSubmit} className="create-form">
        
        <div className="form-field">
          <label htmlFor="content">content:</label>
          <input
            type="text"
            id="content"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="author">author:</label>
          <input
            type="text"
            id="author"
            value={formData.author}
            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="title">title:</label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>
        
        <div className="form-field">
          <label htmlFor="stakeAmount">Stake Amount (TRAC):</label>
          <input
            type="number"
            id="stakeAmount"
            value={formData.stakeAmount}
            onChange={(e) => setFormData({ ...formData, stakeAmount: e.target.value })}
            min="0"
            step="0.1"
          />
        </div>
    
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating...' : 'Create Article'}
        </button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}