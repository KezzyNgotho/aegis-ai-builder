import React, { useState } from 'react';
import { ProposalList } from './components/ProposalList';
import { TokenList } from './components/TokenList';
import { DaoList } from './components/DaoList';
import { CreateProposal } from './components/CreateProposal';
import { CreateToken } from './components/CreateToken';
import { CreateDao } from './components/CreateDao';


function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [connected, setConnected] = useState(false);

  const connectWallet = async () => {
    try {
      if (window.ethereum) {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        setConnected(true);
      } else {
        alert('Please install MetaMask!');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>make-a-dao-governance-platform</h1>
        <div className="wallet-section">
          {!connected ? (
            <button onClick={connectWallet} className="connect-btn">
              Connect Wallet
            </button>
          ) : (
            <span className="connected">🟢 Connected</span>
          )}
        </div>
        <nav>
          <button onClick={() => setCurrentView('dashboard')}>Dashboard</button>
          <button onClick={() => setCurrentView('proposal')}>Proposals</button>
          <button onClick={() => setCurrentView('token')}>Tokens</button>
          <button onClick={() => setCurrentView('dao')}>Daos</button>
          <button onClick={() => setCurrentView('create-proposal')}>Create Proposal</button>
          <button onClick={() => setCurrentView('create-token')}>Create Token</button>
          <button onClick={() => setCurrentView('create-dao')}>Create Dao</button>
          
          
        </nav>
      </header>
      
      <main className="app-main">
        {!connected ? (
          <div className="connect-prompt">
            <h2>Welcome to make-a-dao-governance-platform</h2>
            <p>Please connect your wallet to get started.</p>
          </div>
        ) : (
          <>
            {currentView === 'dashboard' && (
              <div className="dashboard">
                <h2>Dashboard</h2>
                <div className="dashboard-grid">
                  <ProposalList />
                  <TokenList />
                  <DaoList />
                </div>
              </div>
            )}
            
            {currentView === 'proposal' && <ProposalList />}
        {currentView === 'token' && <TokenList />}
        {currentView === 'dao' && <DaoList />}
            {currentView === 'create-proposal' && <CreateProposal />}
        {currentView === 'create-token' && <CreateToken />}
        {currentView === 'create-dao' && <CreateDao />}
            
          </>
        )}
      </main>
    </div>
  );
}

export default App;