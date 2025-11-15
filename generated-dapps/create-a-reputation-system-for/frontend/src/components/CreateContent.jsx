import React, { useState } from 'react';
import { createContent } from '../services/dkgService';

export function CreateContent() {
  const [formData, setFormData] = useState({
    
    
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await createContent(formData);
      setMessage('✅ Content created successfully!');
      setFormData({
        
        
      });
    } catch (error) {
      setMessage('❌ Failed to create content');
      console.error('Error creating content:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-content">
      <h2>Create New Content</h2>
      <form onSubmit={handleSubmit} className="create-form">
        
        
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating...' : 'Create Content'}
        </button>
        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
}