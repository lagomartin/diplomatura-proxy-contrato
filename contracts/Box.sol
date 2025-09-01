// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// Importamos las herramientas necesarias de OpenZeppelin
import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";

// Nuestro contrato hereda de Initializable y OwnableUpgradeable
contract Box is Initializable, OwnableUpgradeable {
    uint256 internal _value;

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers();
    }

    // Esta función reemplaza al constructor en los contratos actualizables
    // El modificador 'initializer' asegura que solo se pueda llamar una vez
    function initialize(uint256 newValue) public initializer {
        __Ownable_init(msg.sender); // Se establece el dueño del contrato
        _value = newValue;
    }

    // Función para guardar un nuevo valor
    function store(uint256 newValue) public {
        _value = newValue;
    }

    // Función para leer el valor guardado
    function retrieve() public view returns (uint256) {
        return _value;
    }
}