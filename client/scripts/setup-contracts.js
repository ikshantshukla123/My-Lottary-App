#!/usr/bin/env node

/**
 * Setup script for configuring contract addresses
 * Run this after deploying your smart contracts
 */

const fs = require('fs');
const path = require('path');

console.log('🎰 Setting up contract addresses for Decentralized Raffle...\n');

// Get contract addresses from user input
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function setupContracts() {
  try {
    console.log('Please provide the contract addresses from your deployment:\n');
    
    const raffleAddress = await question('Raffle Contract Address: ');
    const vrfCoordinatorAddress = await question('VRF Coordinator Address: ');
    const linkTokenAddress = await question('LINK Token Address: ');
    
    if (!raffleAddress || !vrfCoordinatorAddress || !linkTokenAddress) {
      console.log('\n❌ All addresses are required!');
      rl.close();
      return;
    }
    
    // Validate addresses (basic format check)
    const addressRegex = /^0x[a-fA-F0-9]{40}$/;
    if (!addressRegex.test(raffleAddress) || 
        !addressRegex.test(vrfCoordinatorAddress) || 
        !addressRegex.test(linkTokenAddress)) {
      console.log('\n❌ Invalid address format! Addresses must be 42 characters starting with 0x');
      rl.close();
      return;
    }
    
    // Read the current config file
    const configPath = path.join(__dirname, '../src/contracts/config.js');
    let configContent = fs.readFileSync(configPath, 'utf8');
    
    // Update the contract addresses
    configContent = configContent.replace(
      /export const CONTRACT_ADDRESSES = \{[\s\S]*?\};/,
      `export const CONTRACT_ADDRESSES = {
  RAFFLE: "${raffleAddress}",
  VRF_COORDINATOR: "${vrfCoordinatorAddress}",
  LINK_TOKEN: "${linkTokenAddress}",
};`
    );
    
    // Write the updated config
    fs.writeFileSync(configPath, configContent);
    
    console.log('\n✅ Contract addresses updated successfully!');
    console.log('\n📋 Summary:');
    console.log(`   Raffle Contract: ${raffleAddress}`);
    console.log(`   VRF Coordinator: ${vrfCoordinatorAddress}`);
    console.log(`   LINK Token: ${linkTokenAddress}`);
    console.log('\n🚀 You can now start your frontend with: npm run dev');
    
  } catch (error) {
    console.error('\n❌ Error setting up contracts:', error.message);
  } finally {
    rl.close();
  }
}

// Run the setup
setupContracts();
