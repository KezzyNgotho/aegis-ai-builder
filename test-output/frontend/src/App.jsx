import React, { useState } from 'react';
import { UserList } from './components/UserList';
import { ArticleList } from './components/ArticleList';
import { NewList } from './components/NewList';
import { VoteList } from './components/VoteList';
import { CreateArticle } from './components/CreateArticle';
import { CreateNew } from './components/CreateNew';
import { CreateVote } from './components/CreateVote';
import { VotingInterface } from './components/VotingInterface';
import { StakingDashboard } from './components/StakingDashboard';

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
        <h1>NewsVerificationApp</h1>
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
          <button onClick={() => setCurrentView('user')}>Users</button>
          <button onClick={() => setCurrentView('article')}>Articles</button>
          <button onClick={() => setCurrentView('new')}>News</button>
          <button onClick={() => setCurrentView('vote')}>Votes</button>
          <button onClick={() => setCurrentView('create-article')}>Create Article</button>
          <button onClick={() => setCurrentView('create-new')}>Create New</button>
          <button onClick={() => setCurrentView('create-vote')}>Create Vote</button>
          <button onClick={() => setCurrentView('voting')}>Voting</button>
          <button onClick={() => setCurrentView('staking')}>Staking</button>
        </nav>
      </header>
      
      <main className="app-main">
        {!connected ? (
          <div className="connect-prompt">
            <h2>Welcome to NewsVerificationApp</h2>
            <p>Please connect your wallet to get started.</p>
          </div>
        ) : (
          <>
            {currentView === 'dashboard' && (
              <div className="dashboard">
                <h2>Dashboard</h2>
                <div className="dashboard-grid">
                  <UserList />
                  <ArticleList />
                  <NewList />
                  <VoteList />
                </div>
              </div>
            )}
            
            {currentView === 'user' && <UserList />}
        {currentView === 'article' && <ArticleList />}
        {currentView === 'new' && <NewList />}
        {currentView === 'vote' && <VoteList />}
            {currentView === 'create-article' && <CreateArticle />}
        {currentView === 'create-new' && <CreateNew />}
        {currentView === 'create-vote' && <CreateVote />}
            {currentView === 'voting' && <VotingInterface />}
        {currentView === 'staking' && <StakingDashboard />}
          </>
        )}
      </main>
    </div>
  );
}

export default App;