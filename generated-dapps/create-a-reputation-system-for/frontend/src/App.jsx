import React, { useState } from 'react';
import { ContentList } from './components/ContentList';
import { ReputationList } from './components/ReputationList';
import { CreateContent } from './components/CreateContent';
import { CreateReputation } from './components/CreateReputation';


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
        <h1>create-a-reputation-system-for</h1>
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
          <button onClick={() => setCurrentView('content')}>Contents</button>
          <button onClick={() => setCurrentView('reputation')}>Reputations</button>
          <button onClick={() => setCurrentView('create-content')}>Create Content</button>
          <button onClick={() => setCurrentView('create-reputation')}>Create Reputation</button>
          
          
        </nav>
      </header>
      
      <main className="app-main">
        {!connected ? (
          <div className="connect-prompt">
            <h2>Welcome to create-a-reputation-system-for</h2>
            <p>Please connect your wallet to get started.</p>
          </div>
        ) : (
          <>
            {currentView === 'dashboard' && (
              <div className="dashboard">
                <h2>Dashboard</h2>
                <div className="dashboard-grid">
                  <ContentList />
                  <ReputationList />
                </div>
              </div>
            )}
            
            {currentView === 'content' && <ContentList />}
        {currentView === 'reputation' && <ReputationList />}
            {currentView === 'create-content' && <CreateContent />}
        {currentView === 'create-reputation' && <CreateReputation />}
            
          </>
        )}
      </main>
    </div>
  );
}

export default App;