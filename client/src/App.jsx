import React from 'react';
import { useRaffle } from './hooks/useRaffle';
import WalletConnect from './components/WalletConnect';
import RaffleStatus from './components/RaffleStatus';
import RaffleActions from './components/RaffleActions';
import PlayersList from './components/PlayersList';
import './App.css';

function App() {
  const {
    isConnected,
    isLoading,
    error,
    connectWallet,
    entranceFee,
    raffleState,
    players,
    playersCount,
    recentWinner,
    timeUntilNextRaffle,
    contractBalance,
    isRaffleReady,
    enterRaffle,
    performUpkeep,
    refreshData
  } = useRaffle();

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎰 Decentralized Raffle</h1>
        <p>A fair and transparent blockchain-based raffle system</p>
      </header>

      <main className="App-main">
        {/* Wallet Connection */}
        <section className="wallet-section">
          <WalletConnect
            isConnected={isConnected}
            isLoading={isLoading}
            error={error}
            connectWallet={connectWallet}
          />
        </section>

        {/* Raffle Interface - Only show when connected */}
        {isConnected && (
          <>
            {/* Raffle Status */}
            <section className="status-section">
              <RaffleStatus
                raffleState={raffleState}
                entranceFee={entranceFee}
                playersCount={playersCount}
                recentWinner={recentWinner}
                timeUntilNextRaffle={timeUntilNextRaffle}
                contractBalance={contractBalance}
              />
            </section>

            {/* Raffle Actions */}
            <section className="actions-section">
              <RaffleActions
                raffleState={raffleState}
                entranceFee={entranceFee}
                isRaffleReady={isRaffleReady}
                isLoading={isLoading}
                enterRaffle={enterRaffle}
                performUpkeep={performUpkeep}
              />
            </section>

            {/* Players List */}
            <section className="players-section">
              <PlayersList
                players={players}
                playersCount={playersCount}
              />
            </section>

            {/* Refresh Button */}
            <section className="refresh-section">
              <button 
                onClick={refreshData}
                className="refresh-button"
                disabled={isLoading}
              >
                {isLoading ? 'Refreshing...' : 'Refresh Data'}
              </button>
            </section>
          </>
        )}

        {/* Instructions for non-connected users */}
        {!isConnected && (
          <section className="instructions-section">
            <h2>How to Get Started</h2>
            <div className="instructions-grid">
              <div className="instruction-step">
                <h3>1. Start Local Blockchain</h3>
                <p>Run <code>anvil --port 8545</code> in your terminal</p>
              </div>
              
              <div className="instruction-step">
                <h3>2. Deploy Contract</h3>
                <p>Deploy the Raffle contract using the deployment script</p>
              </div>
              
              <div className="instruction-step">
                <h3>3. Connect MetaMask</h3>
                <p>Add localhost:8545 network to MetaMask (Chain ID: 31337)</p>
              </div>
              
              <div className="instruction-step">
                <h3>4. Import Account</h3>
                <p>Import one of the private keys from Anvil to get test ETH</p>
              </div>
              
              <div className="instruction-step">
                <h3>5. Connect Wallet</h3>
                <p>Click "Connect Wallet" above to start using the raffle</p>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="App-footer">
        <p>Built with React + Vite + Foundry + Chainlink VRF</p>
        <p>Local development only - not for production use @All RIGHTS RESERVED IKSHANT SHUKLA</p>
      </footer>
    </div>
  );
}

export default App;
