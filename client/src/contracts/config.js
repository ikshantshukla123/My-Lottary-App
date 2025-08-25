import { RAFFLE_ABI } from "./abi";

// Contract configuration for local development
export const CONTRACT_CONFIG = {
  // Local Anvil/Foundry network
  LOCAL: {
    chainId: '0x7A69', // 31337 in hex
    chainName: 'Localhost 8545',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    rpcUrls: ['http://127.0.0.1:8545'],
    blockExplorerUrls: [],
  },
  
  // Raffle contract settings
  RAFFLE: {
    entranceFee: '0.001', // 0.001 ETH
    interval: 30, // 30 seconds
    gasLane: '0x79d3d8832d904592c0bf9818b621522c988bb8b0c05cdc3b15aea1b6e8db0c15', //from site
    subscriptionId: 1,
    callbackGasLimit: 500000,
  },
  
  // VRF Coordinator (Simple mock for local testing)
  VRF_COORDINATOR:"0x3200B3E272007a8685B0C66c84eb4c03e7E29ed1", //local anvil
    // This will be set after deployment
    
  
};

// Contract addresses (will be populated after deployment)
export const CONTRACT_ADDRESSES = { 
  RAFFLE:"0x591b594f01ae53BFf6Fb44C5dA0a16a62c2f3f6c", //local anvil
  VRF_COORDINATOR:"0x3200B3E272007a8685B0C66c84eb4c03e7E29ed1", 
  LINK_TOKEN:"0x779877A7B0D9E8603169DdbD7836e478b4624789", 
};

// Update contract addresses after deployment
export const updateContractAddresses = (raffle, vrfCoordinator, linkToken) => {
  CONTRACT_ADDRESSES.RAFFLE = raffle;
  CONTRACT_ADDRESSES.VRF_COORDINATOR = vrfCoordinator;
  CONTRACT_ADDRESSES.LINK_TOKEN = linkToken;
  
  console.log('Contract addresses updated:', CONTRACT_ADDRESSES);
};
