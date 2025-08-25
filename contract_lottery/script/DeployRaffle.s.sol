// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import {Script} from "forge-std/Script.sol";
import {Raffle} from "../src/Raffle.sol";
import {HelperConfig} from "./HelperConfig.s.sol";
import {CreateSubscription, FundSubscription, AddConsumer} from "./Interactions.s.sol";

contract DeployRaffle is Script {
    function run() public {
        deployContract();
    }

    function deployContract() public returns (Raffle, HelperConfig) {
        HelperConfig helperConfig = HelperConfig(new HelperConfig());
        HelperConfig.NetworkConfig memory config = helperConfig.getConfig();

        uint256 actualSubscriptionId = config.subscriptionId;
        if (config.subscriptionId == 0) {
            // create subscription
            CreateSubscription createSubscription = new CreateSubscription();
            (uint256 subId, address vrfCoordinator) = createSubscription.createSubscription(config.vrfCoordinator);
            actualSubscriptionId = subId;

            // fund subscription
            FundSubscription fundSubscription = new FundSubscription();
            fundSubscription.fundSubscription(config.vrfCoordinator, subId, config.link);
        }

        // Convert the large subscription ID to a smaller one that fits in uint64
        uint64 raffleSubscriptionId = uint64(actualSubscriptionId % (2**64 - 1));

        vm.startBroadcast();
        Raffle raffle = new Raffle(
            config.entranceFee,
            config.interval,
            config.vrfCoordinator,
            config.gasLane,
            raffleSubscriptionId,
            config.callbackGasLimit
        );
        vm.stopBroadcast();

        // add consumer
        AddConsumer addConsumer = new AddConsumer();
        addConsumer.addConsumer(config.vrfCoordinator, raffleSubscriptionId, address(raffle));

        return (raffle, helperConfig);
    }
}
