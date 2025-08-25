import React from 'react';

const RaffleActions = ({ 
  raffleState, 
  entranceFee, 
  isRaffleReady, 
  isLoading, 
  enterRaffle, 
  performUpkeep 
}) => {
  const handleEnterRaffle = () => {
    enterRaffle();
  };

  const handlePerformUpkeep = () => {
    performUpkeep();
  };

  return (
    <div className="raffle-actions">
      <h2>Raffle Actions</h2>
      
      <div className="actions-grid">
        {/* Enter Raffle Action */}
        <div className="action-card">
          <h3>Enter Raffle</h3>
          <p>Pay {entranceFee} ETH to enter the raffle and have a chance to win!</p>
          
          <button 
            onClick={handleEnterRaffle}
            disabled={raffleState !== 'OPEN' || isLoading}
            className="action-button enter-button"
          >
            {isLoading ? 'Processing...' : `Enter Raffle (${entranceFee} ETH)`}
          </button>
          
          {raffleState !== 'OPEN' && (
            <p className="action-disabled">
              Raffle is currently {raffleState.toLowerCase()}. Please wait for it to open.
            </p>
          )}
        </div>
        
        {/* Perform Upkeep Action */}
        <div className="action-card">
          <h3>Pick Winner</h3>
          <p>Trigger the winner selection when the raffle is ready.</p>
          
          <button 
            onClick={handlePerformUpkeep}
            disabled={!isRaffleReady || isLoading}
            className="action-button upkeep-button"
          >
            {isLoading ? 'Processing...' : 'Pick Winner'}
          </button>
          
          {!isRaffleReady && (
            <div className="upkeep-requirements">
              <p className="action-disabled">Upkeep requirements not met:</p>
              <ul>
                <li>Time interval must have passed</li>
                <li>Raffle must be in OPEN state</li>
                <li>At least 1 player must have entered</li>
                <li>Contract must have ETH balance</li>
              </ul>
            </div>
          )}
        </div>
      </div>
      
      <div className="action-info">
        <h4>How it works:</h4>
        <ol>
          <li><strong>Enter:</strong> Pay the entrance fee to join the raffle</li>
          <li><strong>Wait:</strong> Wait for the time interval to pass</li>
          <li><strong>Trigger:</strong> Anyone can call "Pick Winner" when ready</li>
          <li><strong>Win:</strong> A random winner is selected using Chainlink VRF</li>
          <li><strong>Prize:</strong> Winner receives all the ETH from the raffle</li>
        </ol>
      </div>
    </div>
  );
};

export default RaffleActions;
