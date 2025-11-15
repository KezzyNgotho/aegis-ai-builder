import React, { useState } from 'react';

export function VotingInterface() {
  const [selectedOption, setSelectedOption] = useState('');
  const [stakeAmount, setStakeAmount] = useState(0);
  const [voting, setVoting] = useState(false);

  const handleVote = async () => {
    setVoting(true);
    try {
      // TODO: Implement actual voting logic
      console.log('Voting with:', { selectedOption, stakeAmount });
      alert('Vote submitted!');
    } catch (error) {
      console.error('Error voting:', error);
    } finally {
      setVoting(false);
    }
  };

  return (
    <div className="voting-interface">
      <h2>Voting Interface</h2>
      <div className="vote-form">
        <div className="form-field">
          <label>Select Option:</label>
          <select 
            value={selectedOption} 
            onChange={(e) => setSelectedOption(e.target.value)}
          >
            <option value="">Choose an option</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
        
        <div className="form-field">
          <label>Stake Amount (TRAC):</label>
          <input
            type="number"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(Number(e.target.value))}
            min="0"
            step="0.1"
          />
        </div>

        <button 
          onClick={handleVote} 
          disabled={!selectedOption || stakeAmount <= 0 || voting}
          className="vote-btn"
        >
          {voting ? 'Voting...' : 'Submit Vote'}
        </button>
      </div>
    </div>
  );
}