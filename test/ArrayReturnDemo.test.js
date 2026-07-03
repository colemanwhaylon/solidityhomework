// Basic test. Runs on the local Hardhat chain. No .env or real ETH needed.
//   npx hardhat test

const { expect } = require("chai");
const hre = require("hardhat");

describe("ArrayReturnDemo", function () {
  it("returns the whole array after adding numbers", async function () {
    const factory = await hre.ethers.getContractFactory("ArrayReturnDemo");
    const contract = await factory.deploy();
    await contract.waitForDeployment();

    await (await contract.addNumber(10)).wait();
    await (await contract.addNumber(20)).wait();
    await (await contract.addNumber(30)).wait();

    const result = await contract.getNumbers();
    const numbers = result.map((n) => Number(n));

    expect(numbers).to.deep.equal([10, 20, 30]);
  });

  it("reads a single element by index via the public getter", async function () {
    const factory = await hre.ethers.getContractFactory("ArrayReturnDemo");
    const contract = await factory.deploy();
    await contract.waitForDeployment();

    await (await contract.addNumber(42)).wait();

    expect(Number(await contract.numbers(0))).to.equal(42);
  });
});
