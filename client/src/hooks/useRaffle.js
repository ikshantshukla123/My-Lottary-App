import { useState, useEffect, useCallback } from 'react';
import { 
  initializeContracts, 
  getEntranceFee, 
  getRaffleState, 
  getPlayers, 
  getPlayersLength, 
  getRecentWinner, 
  getLastTimeStamp, 
  checkUpkeep, 
  enterRaffle, 
  performUpkeep,
  onRaffleEntered,
  onWinnerPicked,
  onRequestedRaffleWinner,
  formatAddress,
  formatEther
} from '../contracts/contracts.js';

export const useRaffle = () => {
  // State
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Raffle data
  const [entranceFee, setEntranceFee] = useState('0');
  const [raffleState, setRaffleState] = useState(0); // 0 = OPEN, 1 = CALCULATING
  const [players, setPlayers] = useState([]);
  const [playersCount, setPlayersCount] = useState(0);
  const [recentWinner, setRecentWinner] = useState('');
  const [lastTimeStamp, setLastTimeStamp] = useState(0);
  const [contractBalance, setContractBalance] = useState('0');
  const [upkeepNeeded, setUpkeepNeeded] = useState(false);
  
  // Time tracking
  const [timeUntilNextRaffle, setTimeUntilNextRaffle] = useState(0);
  
  // Initialize contracts
  const connectWallet = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      await initializeContracts();
      setIsConnected(true);
      
      // Load initial data
      await loadRaffleData();
      
      // Set up event listeners
      setupEventListeners();
      
    } catch (err) {
      setError(err.message);
      setIsConnected(false);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  // Load raffle data
  const loadRaffleData = useCallback(async () => {
    try {
      const [
        fee,
        state,
        playersList,
        count,
        winner,
        timestamp,
        upkeep
      ] = await Promise.all([
        getEntranceFee(),
        getRaffleState(),
        getPlayers(),
        getPlayersLength(),
        getRecentWinner(),
        getLastTimeStamp(),
        checkUpkeep()
      ]);
      
      setEntranceFee(fee);
      setRaffleState(state);
      setPlayers(playersList);
      setPlayersCount(count);
      setRecentWinner(winner);
      setLastTimeStamp(timestamp);
      setUpkeepNeeded(upkeep.upkeepNeeded);
      
    } catch (err) {
      console.error('Failed to load raffle data:', err);
    }
  }, []);
  
  // Set up event listeners
  const setupEventListeners = useCallback(() => {
    // Listen for new players entering
    const unsubscribeEntered = onRaffleEntered((player) => {
      console.log('New player entered:', player);
      loadRaffleData(); // Reload data
    });
    
    // Listen for winner picked
    const unsubscribeWinner = onWinnerPicked((winner) => {
      console.log('Winner picked:', winner);
      setRecentWinner(winner);
      loadRaffleData(); // Reload data
    });
    
    // Listen for VRF request
    const unsubscribeRequest = onRequestedRaffleWinner((requestId) => {
      console.log('VRF requested:', requestId);
      setRaffleState(1); // Set to CALCULATING
    });
    
    // Return cleanup function
    return () => {
      unsubscribeEntered();
      unsubscribeWinner();
      unsubscribeRequest();
    };
  }, [loadRaffleData]);
  
  // Enter raffle
  const enterRaffleHandler = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const tx = await enterRaffle(entranceFee);
      await tx.wait();
      
      console.log('Successfully entered raffle!');
      
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [entranceFee]);
  
  // Perform upkeep (pick winner)
  const performUpkeepHandler = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const tx = await performUpkeep();
      await tx.wait();
      
      console.log('Upkeep performed successfully!');
      
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  // Update time until next raffle
  useEffect(() => {
    if (!lastTimeStamp) return;
    
    const updateTime = () => {
      const now = Math.floor(Date.now() / 1000);
      const timePassed = now - lastTimeStamp;
      const interval = 30; // 30 seconds
      const timeRemaining = Math.max(0, interval - timePassed);
      
      setTimeUntilNextRaffle(timeRemaining);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    
    return () => clearInterval(interval);
  }, [lastTimeStamp]);
  
  // Auto-refresh data every 10 seconds
  useEffect(() => {
    if (!isConnected) return;
    
    const interval = setInterval(loadRaffleData, 10000);
    return () => clearInterval(interval);
  }, [isConnected, loadRaffleData]);
  
  // Format raffle state
  const getRaffleStateText = useCallback(() => {
    switch (raffleState) {
      case 0: return 'OPEN';
      case 1: return 'CALCULATING';
      default: return 'UNKNOWN';
    }
  }, [raffleState]);
  
  // Check if raffle is ready for upkeep
  const isRaffleReady = useCallback(() => {
    return upkeepNeeded && raffleState === 0;
  }, [upkeepNeeded, raffleState]);
  
  return {
    // Connection state
    isConnected,
    isLoading,
    error,
    connectWallet,
    
    // Raffle data
    entranceFee,
    raffleState: getRaffleStateText(),
    players,
    playersCount,
    recentWinner: formatAddress(recentWinner),
    lastTimeStamp,
    contractBalance,
    upkeepNeeded,
    
    // Time tracking
    timeUntilNextRaffle,
    
    // Actions
    enterRaffle: enterRaffleHandler,
    performUpkeep: performUpkeepHandler,
    
    // Computed values
    isRaffleReady: isRaffleReady(),
    
    // Refresh data
    refreshData: loadRaffleData
  };
};
