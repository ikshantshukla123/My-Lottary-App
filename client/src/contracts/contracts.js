import { ethers } from 'ethers';
import { RAFFLE_ABI, VRF_COORDINATOR_ABI } from './abi.js';
import { CONTRACT_ADDRESSES } from './config.js';

// Contract instances
let raffleContract = null;
let vrfCoordinatorContract = null;
let provider = null;
let signer = null;

// Initialize contracts
export const initializeContracts = async () => {
  try {
    // Check if MetaMask is installed
    if (typeof window.ethereum === 'undefined') {
      throw new Error('MetaMask is not installed!');
    }

    // Request account access
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    
    // Create provider and signer
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    
    // Check if we're on the right network
    const network = await provider.getNetwork();
    console.log("Connected chainId:", network.chainId.toString());
    if (network.chainId !== 31337n) {
      throw new Error('Please connect to Localhost 8545 (Chain ID: 31337)');
    }
    console.log("RAFFLE address from config:", CONTRACT_ADDRESSES.RAFFLE);
    console.log("VRF address from config:", CONTRACT_ADDRESSES.VRF_COORDINATOR);
    // Initialize contract instances
    if (CONTRACT_ADDRESSES.RAFFLE) {
     
raffleContract = new ethers.Contract(
  ethers.getAddress(CONTRACT_ADDRESSES.RAFFLE.trim()),
  RAFFLE_ABI,
  signer
);
      console.log("Raffle initialized at:", raffleContract.target);
    }
    
    if (CONTRACT_ADDRESSES.VRF_COORDINATOR) {
      vrfCoordinatorContract = new ethers.Contract(
        ethers.getAddress(CONTRACT_ADDRESSES.VRF_COORDINATOR.trim()),
        VRF_COORDINATOR_ABI,
        signer
      );
      
      console.log("Raffle initialized at:", raffleContract.target);
    }
    
    return { provider, signer, raffleContract, vrfCoordinatorContract };
  } catch (error) {
    console.error('Failed to initialize contracts:', error);
    throw error;
  }
};

// Get contract instances
export const getContracts = () => ({
  raffleContract,
  vrfCoordinatorContract,
  provider,
  signer
});

// Raffle contract functions
export const getEntranceFee = async () => {
  if (!raffleContract) throw new Error('Contract not initialized');
  const fee = await raffleContract.getEntranceFee();
  return ethers.formatEther(fee);
};

export const getRaffleState = async () => {
  if (!raffleContract) throw new Error('Contract not initialized');
  const state = await raffleContract.getRaffleState();
  return parseInt(state);
};

export const getPlayers = async () => {
  if (!raffleContract) throw new Error('Contract not initialized');
  const players = await raffleContract.getPlayers();
  return players;
};

export const getPlayersLength = async () => {
  if (!raffleContract) throw new Error('Contract not initialized');
  const length = await raffleContract.getPlayersLength();
  return parseInt(length);
};

export const getRecentWinner = async () => {
  if (!raffleContract) throw new Error('Contract not initialized');
  const winner = await raffleContract.getRecentWinner();
  return winner;
};

export const getLastTimeStamp = async () => {
  if (!raffleContract) throw new Error('Contract not initialized');
  const timestamp = await raffleContract.getLastTimeStamp();
  return parseInt(timestamp);
};

export const checkUpkeep = async () => {
  if (!raffleContract) throw new Error('Contract not initialized');
  const [upkeepNeeded, performData] = await raffleContract.checkUpkeep('0x');
  return { upkeepNeeded, performData };
};

export const enterRaffle = async (entranceFee) => {
  if (!raffleContract) throw new Error('Contract not initialized');
  
  const feeInWei = ethers.parseEther(entranceFee);
  const tx = await raffleContract.enterRaffle({ value: feeInWei });
  
  return tx;
};

export const performUpkeep = async () => {
  if (!raffleContract) throw new Error('Contract not initialized');
  
  const tx = await raffleContract.performUpkeep('0x');
  return tx;
};

// Event listeners
export const onRaffleEntered = (callback) => {
  if (!raffleContract) throw new Error('Contract not initialized');
  
  raffleContract.on('RaffleEntered', callback);
  
  return () => {
    raffleContract.off('RaffleEntered', callback);
  };
};

export const onWinnerPicked = (callback) => {
  if (!raffleContract) throw new Error('Contract not initialized');
  
  raffleContract.on('WinnerPicked', callback);
  
  return () => {
    raffleContract.off('WinnerPicked', callback);
  };
};

export const onRequestedRaffleWinner = (callback) => {
  if (!raffleContract) throw new Error('Contract not initialized');
  
  raffleContract.on('RequestedRaffleWinner', callback);
  
  return () => {
    raffleContract.off('RequestedRaffleWinner', callback);
  };
};

// Utility functions
export const formatAddress = (address) => {
  if (!address) return 'N/A';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatEther = (wei) => {
  if (!wei) return '0';
  return ethers.formatEther(wei);
};

export const parseEther = (ether) => {
  if (!ether) return ethers.parseEther('0');
  return ethers.parseEther(ether);
};
