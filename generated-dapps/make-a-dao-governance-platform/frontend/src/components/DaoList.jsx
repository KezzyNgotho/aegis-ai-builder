import React, { useState, useEffect } from 'react';
import { getDaos } from '../services/dkgService';

export function DaoList() {
  const [daos, setDaos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getDaos();
        setDaos(data);
      } catch (err) {
        setError('Failed to load daos');
        console.error('Error fetching daos:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading Daos...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="dao-list">
      <h2>Daos</h2>
      <div className="list">
        {daos.length === 0 ? (
          <p>No daos found.</p>
        ) : (
          daos.map((dao) => (
            <div key={dao.id} className="dao-item card">
              <h3>Dao #{dao.id.slice(-6)}</h3>
              
              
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