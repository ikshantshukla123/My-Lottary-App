import React from 'react';

const WalletConnect = ({ isConnected, isLoading, error, connectWallet }) => {
  if (isConnected) {
    return (
      <div className="wallet-connected">
        <div className="status-indicator connected">
          <span className="status-dot"></span>
          Wallet Connected
        </div>
      </div>
    );
  }

  return (
    <div className="wallet-connect">
      <button 
        onClick={connectWallet}
        disabled={isLoading}
        className="connect-button"
      >
        {isLoading ? 'Connecting...' : 'Connect Wallet'}
      </button>
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      <div className="connection-info">
        <p>Please connect your MetaMask wallet to participate in the raffle.</p>
        <p className="network-info">
          <strong>Required Network:</strong> Localhost 8545 (Chain ID: 31337)
        </p>
      </div>
    </div>
  );
};

export default WalletConnect;
