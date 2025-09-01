# Proyecto de Contrato Actualizable con Proxy

Este proyecto es una demostración de un contrato inteligente actualizable utilizando el patrón de proxy con Hardhat y OpenZeppelin, como parte del Trabajo Práctico de la Diplomatura UTN.

## Descripción

El proyecto incluye:
- Un contrato `Box` (V1) que permite almacenar un valor numérico.
- Un contrato `BoxV2` que hereda de V1 y añade una función `increment()`.
- Scripts para desplegar y actualizar el contrato mediante un proxy.
- Tests automatizados que verifican la persistencia del estado después de la actualización.

## Instalación

1. Clona el repositorio.
2. Instala las dependencias con npm:
   bash
   npm install
3. Iniciar la red local de Hardhat:
   bash
   npx hardhat node
4. Ejecutar los tests:
   bash
   npx hardhat test
5. Desplegar el contrato (V1):
   bash
   npx hardhat run scripts/deploy-box.js --network localhost
6. Actualizar el contrato (V2):
Antes de ejecutar, asegúrate de actualizar la dirección del proxy en el archivo scripts/upgrade-box.js.
   bash
   npx hardhat run scripts/upgrade-box.js --network localhost
