// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import {VRFV2PlusClient} from "../../lib/chainlink-brownie-contracts/contracts/src/v0.8/vrf/dev/libraries/VRFV2PlusClient.sol";

contract SimpleVRFCoordinator {
    event RandomWordsRequested(
        bytes32 indexed keyHash,
        uint256 requestId,
        uint256 preSeed,
        uint256 indexed subId,
        uint16 minimumRequestConfirmations,
        uint32 callbackGasLimit,
        uint32 numWords,
        bytes extraArgs,
        address indexed sender
    );

    function requestRandomWords(VRFV2PlusClient.RandomWordsRequest calldata request) external returns (uint256) {
        // Just emit the event and return a simple request ID
        uint256 requestId = uint256(keccak256(abi.encodePacked(block.timestamp, msg.sender, request.subId)));
        
        emit RandomWordsRequested(
            request.keyHash,
            requestId,
            0, // preSeed
            request.subId,
            0, // minimumRequestConfirmations
            request.callbackGasLimit,
            request.numWords,
            request.extraArgs,
            msg.sender
        );
        
        return requestId;
    }
}
