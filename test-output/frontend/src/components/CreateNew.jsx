import React, { useState } from 'react';
import { createNew } from '../services/dkgService';

export function CreateNew() {
  const [formData, setFormData] = useState({
    content: '',
    author: '',
    title: '',
    source: '',
    category: ''
    , stakeAmount: 0
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await createNew(formData);
      setMessage('✅ New created successfully!');
      setFormData({
        content: '',
        author: '',
        title: '',
        source: '',
        category: ''
        , stakeAmount: 0
      });
    } catch (error) {
      setMessage('❌ Failed to create new');
      console.error('Error creating new:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-new">
      <h2>Create New New</h2>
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
          <label htmlFor="source">source:</label>
          <input
            type="text"
            id="source"
            value={formData.source}
            onChange={(e) => setFormData({ ...formData, source: e.target.value })}
            
          />
        </div>
        <div className="form-field">
          <label htmlFor="category">category:</label>
          <input
            type="text"
            id="category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            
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
          {loading ? 'Creating...' : 'Create New'}
        </button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}