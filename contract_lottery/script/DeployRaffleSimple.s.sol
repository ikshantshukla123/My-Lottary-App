// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import {Script,console} from "forge-std/Script.sol";
import {Raffle} from "../src/Raffle.sol";
import {SimpleVRFCoordinator} from "../test/mocks/SimpleVRFCoordinator.sol";

contract DeployRaffleSimple is Script {
    function run() public {
        // Deploy simple VRF coordinator mock
        vm.startBroadcast();
        SimpleVRFCoordinator vrfCoordinator = new SimpleVRFCoordinator();
        vm.stopBroadcast();

        // Deploy Raffle contract with simple configuration
        vm.startBroadcast();
        Raffle raffle = new Raffle(
            0.001 ether,  // entranceFee - much cheaper for local testing
            30,           // interval in seconds
            address(vrfCoordinator),  // vrfCoordinator
            0x79d3d8832d904592c0bf9818b621522c988bb8b0c05cdc3b15aea1b6e8db0c15,  // gasLane
            1,            // subscriptionId - simple ID for local testing
            500000        // callbackGasLimit
        );
        vm.stopBroadcast();

        console.log("Simple VRF Coordinator deployed at:", address(vrfCoordinator));
        console.log("Raffle contract deployed at:", address(raffle));
        console.log("Entrance fee set to: 0.001 ETH");
        console.log("Interval set to: 30 seconds");
    }
}
