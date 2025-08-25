# 🎰 Decentralized Raffle Frontend

A beautiful, modern React frontend for the Decentralized Raffle smart contract built with Foundry and Chainlink VRF.

## ✨ Features

- **🎨 Modern UI/UX**: Beautiful gradient design with glassmorphism effects
- **🔗 Wallet Integration**: Seamless MetaMask connection
- **📊 Real-time Updates**: Live raffle status and player information
- **⏰ Countdown Timer**: Visual countdown to next raffle
- **🎯 Smart Actions**: Enter raffle and trigger winner selection
- **📱 Responsive Design**: Works perfectly on all devices
- **🔄 Auto-refresh**: Automatic data updates every 10 seconds

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- MetaMask browser extension
- Local blockchain (Anvil/Foundry)

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Local Blockchain

In your contract directory, start Anvil:

```bash
anvil --port 8545
```

### 3. Deploy Smart Contract

Deploy the Raffle contract using the simple deployment script:

```bash
forge script script/DeployRaffleSimple.s.sol \
  --rpc-url http://127.0.0.1:8545 \
  --private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80 \
  --broadcast
```

### 4. Update Contract Addresses

After deployment, copy the contract addresses and update `src/contracts/config.js`:

```javascript
export const CONTRACT_ADDRESSES = {
  RAFFLE: "0x...", // Your deployed Raffle contract address
  VRF_COORDINATOR: "0x...", // Your deployed VRF coordinator address
  LINK_TOKEN: "0x...", // Your deployed LINK token address
};
```

### 5. Configure MetaMask

Add the local network to MetaMask:
- **Network Name**: Localhost 8545
- **RPC URL**: http://127.0.0.1:8545
- **Chain ID**: 31337
- **Currency Symbol**: ETH

### 6. Import Test Account

Import one of the private keys from Anvil to get test ETH:
- **Private Key**: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
- **Address**: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`

### 7. Start Frontend

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 How to Use

### 1. Connect Wallet
- Click "Connect Wallet" button
- Approve MetaMask connection
- Ensure you're on the correct network (Localhost 8545)

### 2. Enter Raffle
- Pay the entrance fee (0.001 ETH)
- Wait for transaction confirmation
- See your address added to the players list

### 3. Trigger Winner Selection
- Wait for the time interval to pass (30 seconds)
- Click "Pick Winner" when the button becomes active
- Watch the VRF process complete
- See the winner receive all the ETH!

## 🏗️ Project Structure

```
client/
├── src/
│   ├── components/          # React components
│   │   ├── WalletConnect.jsx
│   │   ├── RaffleStatus.jsx
│   │   ├── RaffleActions.jsx
│   │   └── PlayersList.jsx
│   ├── contracts/           # Contract integration
│   │   ├── config.js        # Configuration
│   │   ├── abi.js          # Contract ABIs
│   │   └── contracts.js     # Contract functions
│   ├── hooks/               # Custom React hooks
│   │   └── useRaffle.js     # Main raffle logic
│   ├── App.jsx              # Main app component
│   └── App.css              # Styling
├── package.json
└── README.md
```

## 🔧 Configuration

### Contract Settings

Edit `src/contracts/config.js` to customize:

- **Entrance Fee**: Default 0.001 ETH
- **Raffle Interval**: Default 30 seconds
- **Network Configuration**: Local development settings

### Styling

Modify `src/App.css` to customize:

- **Colors**: Update CSS variables for theme
- **Layout**: Adjust grid and spacing
- **Animations**: Modify transitions and effects

## 🎨 Customization

### Adding New Features

1. **New Components**: Create in `src/components/`
2. **Contract Functions**: Add to `src/contracts/contracts.js`
3. **Custom Hooks**: Create in `src/hooks/`
4. **Styling**: Update `src/App.css`

### Example: Add Transaction History

```javascript
// In contracts.js
export const getTransactionHistory = async () => {
  // Implementation
};

// In useRaffle.js
const [transactions, setTransactions] = useState([]);

// In new component
const TransactionHistory = ({ transactions }) => {
  // Component implementation
};
```

## 🐛 Troubleshooting

### Common Issues

#### "MetaMask is not installed"
- Install MetaMask browser extension
- Refresh the page

#### "Please connect to Localhost 8545"
- Add localhost:8545 network to MetaMask
- Ensure Chain ID is 31337

#### "Contract not initialized"
- Check contract addresses in config
- Ensure contracts are deployed
- Verify network connection

#### "Insufficient funds"
- Import test account from Anvil
- Ensure account has ETH balance

### Debug Mode

Enable console logging by checking browser console for:
- Contract initialization
- Transaction status
- Event emissions
- Error details

## 🚀 Deployment

### Local Development
- ✅ Ready to use with local blockchain
- ✅ Full functionality with mock VRF

### Testnet Deployment
- ⚠️ Requires real Chainlink VRF setup
- ⚠️ Update network configuration
- ⚠️ Fund VRF subscription with LINK

### Production Deployment
- ❌ Not recommended for production
- ❌ Requires security audit
- ❌ Real VRF coordinator integration

## 📚 Dependencies

- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **Ethers.js 6.7**: Ethereum interaction
- **MetaMask**: Wallet connection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- **Foundry**: Smart contract development framework
- **Chainlink**: VRF for fair randomness
- **React**: Frontend framework
- **Vite**: Modern build tool

---

**Happy Raffling! 🎰✨**
