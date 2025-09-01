// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// Importamos el contrato V1 para poder heredar de él
import "./Box.sol";

// Heredamos de Box para asegurarnos de que el storage layout sea el mismo
contract BoxV2 is Box {
    // Esta es la nueva función que queremos agregar
    function increment() public {
        _value = _value + 1;
    }
}