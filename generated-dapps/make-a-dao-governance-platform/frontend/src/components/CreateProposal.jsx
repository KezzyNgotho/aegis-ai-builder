import React, { useState } from 'react';
import { createProposal } from '../services/dkgService';

export function CreateProposal() {
  const [formData, setFormData] = useState({
    proposer: '',
    description: '',
    deadline: ''
    
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await createProposal(formData);
      setMessage('✅ Proposal created successfully!');
      setFormData({
        proposer: '',
        description: '',
        deadline: ''
        
      });
    } catch (error) {
      setMessage('❌ Failed to create proposal');
      console.error('Error creating proposal:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-proposal">
      <h2>Create New Proposal</h2>
      <form onSubmit={handleSubmit} className="create-form">
        
        <div className="form-field">
          <label htmlFor="proposer">proposer:</label>
          <input
            type="text"
            id="proposer"
            value={formData.proposer}
            onChange={(e) => setFormData({ ...formData, proposer: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="description">description:</label>
          <input
            type="text"
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="deadline">deadline:</label>
          <input
            type="datetime-local"
            id="deadline"
            value={formData.deadline}
            onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
            required
          />
        </div>
        
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating...' : 'Create Proposal'}
        </button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}