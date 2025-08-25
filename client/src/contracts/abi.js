// Raffle Contract ABI
export const RAFFLE_ABI = [
  // Read functions
  {
    "inputs": [],
    "name": "getEntranceFee",
    "outputs": [{"type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getRaffleState",
    "outputs": [{"type": "uint8"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"type": "uint256"}],
    "name": "getPlayer",
    "outputs": [{"type": "address"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getRecentWinner",
    "outputs": [{"type": "address"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getPlayers",
    "outputs": [{"type": "address[]"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getPlayersLength",
    "outputs": [{"type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getLastTimeStamp",
    "outputs": [{"type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"type": "bytes"}],
    "name": "checkUpkeep",
    "outputs": [
      {"type": "bool"},
      {"type": "bytes"}
    ],
    "stateMutability": "view",
    "type": "function"
  },
  
  // Write functions
  {
    "inputs": [],
    "name": "enterRaffle",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [{"type": "bytes"}],
    "name": "performUpkeep",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  
  // Events
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "name": "player",
        "type": "address"
      }
    ],
    "name": "RaffleEntered",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "name": "winner",
        "type": "address"
      }
    ],
    "name": "WinnerPicked",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "name": "requestId",
        "type": "uint256"
      }
    ],
    "name": "RequestedRaffleWinner",
    "type": "event"
  }
];

// Simple VRF Coordinator ABI (for local testing)
export const VRF_COORDINATOR_ABI = [
  {
    "inputs": [
      {
        "components": [
          {"type": "bytes32", "name": "keyHash"},
          {"type": "uint256", "name": "subId"},
          {"type": "uint16", "name": "requestConfirmations"},
          {"type": "uint32", "name": "callbackGasLimit"},
          {"type": "uint32", "name": "numWords"},
          {"type": "bytes", "name": "extraArgs"}
        ],
        "type": "tuple",
        "name": "request"
      }
    ],
    "name": "requestRandomWords",
    "outputs": [{"type": "uint256"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "name": "keyHash", "type": "bytes32"},
      {"indexed": false, "name": "requestId", "type": "uint256"},
      {"indexed": false, "name": "preSeed", "type": "uint256"},
      {"indexed": true, "name": "subId", "type": "uint256"},
      {"indexed": false, "name": "minimumRequestConfirmations", "type": "uint16"},
      {"indexed": false, "name": "callbackGasLimit", "type": "uint32"},
      {"indexed": false, "name": "numWords", "type": "uint32"},
      {"indexed": false, "name": "extraArgs", "type": "bytes"},
      {"indexed": true, "name": "sender", "type": "address"}
    ],
    "name": "RandomWordsRequested",
    "type": "event"
  }
];
