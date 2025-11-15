import React, { useState } from 'react';
import { createToken } from '../services/dkgService';

export function CreateToken() {
  const [formData, setFormData] = useState({
    
    
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await createToken(formData);
      setMessage('✅ Token created successfully!');
      setFormData({
        
        
      });
    } catch (error) {
      setMessage('❌ Failed to create token');
      console.error('Error creating token:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-token">
      <h2>Create New Token</h2>
      <form onSubmit={handleSubmit} className="create-form">
        
        
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating...' : 'Create Token'}
        </button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}