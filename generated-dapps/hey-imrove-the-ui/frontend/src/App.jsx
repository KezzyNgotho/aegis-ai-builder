import React, { useState } from 'react';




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
        <h1>hey-imrove-the-ui</h1>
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
          
          
          
          
        </nav>
      </header>
      
      <main className="app-main">
        {!connected ? (
          <div className="connect-prompt">
            <h2>Welcome to hey-imrove-the-ui</h2>
            <p>Please connect your wallet to get started.</p>
          </div>
        ) : (
          <>
            {currentView === 'dashboard' && (
              <div className="dashboard">
                <h2>Dashboard</h2>
                <div className="dashboard-grid">
                  
                </div>
              </div>
            )}
            
            
            
            
          </>
        )}
      </main>
    </div>
  );
}

export default App;