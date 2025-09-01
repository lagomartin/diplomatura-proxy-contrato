const { expect } = require("chai");
const { ethers, upgrades } = require("hardhat");

describe("Box (Proxy)", function () {
  let box;

  beforeEach(async function () {
    const Box = await ethers.getContractFactory("Box");
    box = await upgrades.deployProxy(Box, [42], { initializer: "initialize" });
    await box.waitForDeployment();
  });

  it("should retrieve value previously stored", async function () {
    expect((await box.retrieve()).toString()).to.equal('42');
  });

  it("should upgrade to V2 and maintain state", async function () {
    const BoxV2 = await ethers.getContractFactory("BoxV2");
    const upgradedBox = await upgrades.upgradeProxy(await box.getAddress(), BoxV2);
    await upgradedBox.waitForDeployment();

    expect((await upgradedBox.retrieve()).toString()).to.equal('42');
  });

  it("should have a working increment function after upgrade", async function() {
    const BoxV2 = await ethers.getContractFactory("BoxV2");
    const upgradedBox = await upgrades.upgradeProxy(await box.getAddress(), BoxV2);
    await upgradedBox.waitForDeployment();

    await upgradedBox.increment();

    expect((await upgradedBox.retrieve()).toString()).to.equal('43');
  });
});