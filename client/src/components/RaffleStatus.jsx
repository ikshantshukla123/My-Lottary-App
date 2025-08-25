import React from 'react';

const RaffleStatus = ({ 
  raffleState, 
  entranceFee, 
  playersCount, 
  recentWinner, 
  timeUntilNextRaffle,
  contractBalance 
}) => {
  const formatTime = (seconds) => {
    if (seconds <= 0) return 'Ready!';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStateColor = () => {
    switch (raffleState) {
      case 'OPEN': return 'state-open';
      case 'CALCULATING': return 'state-calculating';
      default: return 'state-unknown';
    }
  };

  return (
    <div className="raffle-status">
      <h2>Raffle Status</h2>
      
      <div className="status-grid">
        <div className="status-item">
          <label>Current State:</label>
          <span className={`state ${getStateColor()}`}>
            {raffleState}
          </span>
        </div>
        
        <div className="status-item">
          <label>Entrance Fee:</label>
          <span className="value">{entranceFee} ETH</span>
        </div>
        
        <div className="status-item">
          <label>Players:</label>
          <span className="value">{playersCount}</span>
        </div>
        
        <div className="status-item">
          <label>Contract Balance:</label>
          <span className="value">{contractBalance} ETH</span>
        </div>
        
        <div className="status-item">
          <label>Time Until Next Raffle:</label>
          <span className="value countdown">
            {formatTime(timeUntilNextRaffle)}
          </span>
        </div>
        
        {recentWinner && (
          <div className="status-item">
            <label>Recent Winner:</label>
            <span className="value winner">{recentWinner}</span>
          </div>
        )}
      </div>
      
      <div className="status-description">
        {raffleState === 'OPEN' ? (
          <p>The raffle is currently open for entries. Players can enter by paying the entrance fee.</p>
        ) : (
          <p>The raffle is currently calculating the winner. Please wait for the process to complete.</p>
        )}
      </div>
    </div>
  );
};

export default RaffleStatus;
