import React, { useState } from 'react';

export function StakingDashboard() {
  const [stakeAmount, setStakeAmount] = useState(0);
  const [staking, setStaking] = useState(false);
  const [userStake, setUserStake] = useState(0);

  const handleStake = async () => {
    setStaking(true);
    try {
      // TODO: Implement actual staking logic
      console.log('Staking:', stakeAmount);
      setUserStake(userStake + stakeAmount);
      alert('Tokens staked successfully!');
      setStakeAmount(0);
    } catch (error) {
      console.error('Error staking:', error);
    } finally {
      setStaking(false);
    }
  };

  return (
    <div className="staking-dashboard">
      <h2>Staking Dashboard</h2>
      
      <div className="stake-info">
        <h3>Your Staked Balance: {userStake} TRAC</h3>
      </div>

      <div className="stake-form">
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
          onClick={handleStake} 
          disabled={stakeAmount <= 0 || staking}
          className="stake-btn"
        >
          {staking ? 'Staking...' : 'Stake Tokens'}
        </button>
      </div>
    </div>
  );
}