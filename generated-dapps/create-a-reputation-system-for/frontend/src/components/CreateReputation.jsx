import React, { useState } from 'react';
import { createReputation } from '../services/dkgService';

export function CreateReputation() {
  const [formData, setFormData] = useState({
    user: '',
    score: '',
    earnedFrom: ''
    
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await createReputation(formData);
      setMessage('✅ Reputation created successfully!');
      setFormData({
        user: '',
        score: '',
        earnedFrom: ''
        
      });
    } catch (error) {
      setMessage('❌ Failed to create reputation');
      console.error('Error creating reputation:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-reputation">
      <h2>Create New Reputation</h2>
      <form onSubmit={handleSubmit} className="create-form">
        
        <div className="form-field">
          <label htmlFor="user">user:</label>
          <input
            type="text"
            id="user"
            value={formData.user}
            onChange={(e) => setFormData({ ...formData, user: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="score">score:</label>
          <input
            type="number"
            id="score"
            value={formData.score}
            onChange={(e) => setFormData({ ...formData, score: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="earnedFrom">earnedFrom:</label>
          <input
            type="text"
            id="earnedFrom"
            value={formData.earnedFrom}
            onChange={(e) => setFormData({ ...formData, earnedFrom: e.target.value })}
            
          />
        </div>
        
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating...' : 'Create Reputation'}
        </button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}