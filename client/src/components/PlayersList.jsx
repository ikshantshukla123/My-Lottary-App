import React from 'react';

const PlayersList = ({ players, playersCount }) => {
  if (playersCount === 0) {
    return (
      <div className="players-list">
        <h2>Players</h2>
        <div className="no-players">
          <p>No players have entered the raffle yet.</p>
          <p>Be the first to enter and have a chance to win!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="players-list">
      <h2>Players ({playersCount})</h2>
      
      <div className="players-grid">
        {players.map((player, index) => (
          <div key={index} className="player-card">
            <div className="player-number">#{index + 1}</div>
            <div className="player-address">{player}</div>
            <div className="player-status">Entered</div>
          </div>
        ))}
      </div>
      
      <div className="players-summary">
        <p>
          <strong>{playersCount}</strong> player{playersCount !== 1 ? 's' : ''} have entered the raffle.
        </p>
        {playersCount > 1 && (
          <p>Each player has a {((1 / playersCount) * 100).toFixed(2)}% chance of winning!</p>
        )}
      </div>
    </div>
  );
};

export default PlayersList;
