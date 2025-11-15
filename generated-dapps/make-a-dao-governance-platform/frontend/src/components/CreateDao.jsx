import React, { useState } from 'react';
import { createDao } from '../services/dkgService';

export function CreateDao() {
  const [formData, setFormData] = useState({
    
    
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await createDao(formData);
      setMessage('✅ Dao created successfully!');
      setFormData({
        
        
      });
    } catch (error) {
      setMessage('❌ Failed to create dao');
      console.error('Error creating dao:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-dao">
      <h2>Create New Dao</h2>
      <form onSubmit={handleSubmit} className="create-form">
        
        
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating...' : 'Create Dao'}
        </button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}