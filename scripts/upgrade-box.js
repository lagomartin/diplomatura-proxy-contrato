const { ethers, upgrades } = require("hardhat");

// ¡Pega aquí la dirección de tu proxy desplegado!
const PROXY_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

async function main() {
  // Obtenemos el "molde" del nuevo contrato (V2)
  const BoxV2 = await ethers.getContractFactory("BoxV2");
  console.log("Upgrading Box to V2...");

  // Usamos la función upgradeProxy para actualizar el contrato
  await upgrades.upgradeProxy(PROXY_ADDRESS, BoxV2);

  console.log("Box upgraded successfully to V2");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});