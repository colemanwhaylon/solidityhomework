// Deploy ArrayReturnDemo, add three numbers, then read the whole array.
//
// Run on the local in-memory chain (fast, no setup, no real ETH):
//   npx hardhat run scripts/deploy.js
//
// Run on Sepolia (needs .env filled in and a funded test wallet):
//   npx hardhat run scripts/deploy.js --network sepolia

const hre = require("hardhat");

async function main() {
  // Hardhat compiles automatically and gives us the factory by contract name.
  const factory = await hre.ethers.getContractFactory("ArrayReturnDemo");

  const contract = await factory.deploy();
  await contract.waitForDeployment();
  console.log("Deployed at:", await contract.getAddress());

  // Write data. Each call is a transaction, so we wait for it.
  await (await contract.addNumber(10)).wait();
  await (await contract.addNumber(20)).wait();
  await (await contract.addNumber(30)).wait();

  // Read / show the whole array.
  const result = await contract.getNumbers();
  console.log("Array:", result.map((n) => Number(n)));
  // Expected: Array: [ 10, 20, 30 ]
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
