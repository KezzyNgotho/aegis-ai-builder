import React, { useState } from 'react';
import { createVote } from '../services/dkgService';

export function CreateVote() {
  const [formData, setFormData] = useState({
    voter: '',
    targetId: '',
    choice: '',
    stakeAmount: ''
    , stakeAmount: 0
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await createVote(formData);
      setMessage('✅ Vote created successfully!');
      setFormData({
        voter: '',
        targetId: '',
        choice: '',
        stakeAmount: ''
        , stakeAmount: 0
      });
    } catch (error) {
      setMessage('❌ Failed to create vote');
      console.error('Error creating vote:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-vote">
      <h2>Create New Vote</h2>
      <form onSubmit={handleSubmit} className="create-form">
        
        <div className="form-field">
          <label htmlFor="voter">voter:</label>
          <input
            type="text"
            id="voter"
            value={formData.voter}
            onChange={(e) => setFormData({ ...formData, voter: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="targetId">targetId:</label>
          <input
            type="text"
            id="targetId"
            value={formData.targetId}
            onChange={(e) => setFormData({ ...formData, targetId: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="choice">choice:</label>
          <input
            type="checkbox"
            id="choice"
            value={formData.choice}
            onChange={(e) => setFormData({ ...formData, choice: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="stakeAmount">stakeAmount:</label>
          <input
            type="number"
            id="stakeAmount"
            value={formData.stakeAmount}
            onChange={(e) => setFormData({ ...formData, stakeAmount: e.target.value })}
            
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
          {loading ? 'Creating...' : 'Create Vote'}
        </button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}