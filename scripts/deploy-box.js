// Importamos las herramientas 'ethers' y 'upgrades' de Hardhat y OpenZeppelin.
const { ethers, upgrades } = require("hardhat");

// 'async function main()' es el punto de entrada estándar para los scripts de Hardhat.
async function main() {
  // 1. Obtenemos el "molde" del contrato.
  // Hardhat compila el contrato 'Box.sol' y nos prepara para desplegarlo.
  const Box = await ethers.getContractFactory("Box");
  console.log("Deploying Box contract...");

  // 2. Desplegamos el proxy. ¡Esta es la función MÁS IMPORTANTE! 
  // Es la "mejor opción" porque OpenZeppelin se encarga de todo automáticamente.
  const boxProxy = await upgrades.deployProxy(Box, [42], {
    initializer: "initialize",
  });

  // 3. Esperamos a que el despliegue se confirme en la red.
  await boxProxy.waitForDeployment();

  // 4. Imprimimos la dirección del PROXY.
  // Esta es la única dirección con la que interactuaremos.
  const address = await boxProxy.getAddress();
  console.log("Box (proxy) deployed to:", address);
}

// Patrón estándar para ejecutar la función 'main' y capturar cualquier error.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});