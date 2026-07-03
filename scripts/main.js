// main.js — the primary script for this project.
//
// Deploys ArrayReturnDemo to the Sepolia testnet, adds three numbers, then
// reads the whole array back. Uses raw ethers (no Hardhat runtime), so it
// loads the compiled artifact directly.
//
// Run it:
//   npm start
//
// That runs "hardhat compile" first (to produce the artifact this script
// loads) and then this file. You can also do it by hand:
//   npx hardhat compile
//   node scripts/main.js
//
// Setup once (see README.md):
//   npm install
//   Copy .env.example to .env and fill in:
//     SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
//     PRIVATE_KEY=0xyour_test_wallet_private_key   (throwaway wallet only)
//   Fund that wallet with Sepolia test ETH from a faucet first.
//
// Never commit your .env file or share your private key.

require("dotenv").config();
const { ethers } = require("ethers");

(async () => {
  try {
    if (!process.env.SEPOLIA_RPC_URL || !process.env.PRIVATE_KEY) {
      throw new Error(
        "Missing SEPOLIA_RPC_URL or PRIVATE_KEY. Copy .env.example to .env and fill them in."
      );
    }

    // Hardhat writes the compiled artifact here after "hardhat compile".
    let artifact;
    try {
      artifact = require("../artifacts/contracts/ArrayReturnDemo.sol/ArrayReturnDemo.json");
    } catch {
      throw new Error(
        "Compiled artifact not found. Run 'npx hardhat compile' first " +
          "(or just use 'npm start', which compiles for you)."
      );
    }

    // Point at Sepolia, not localhost.
    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);

    // Sepolia does not hold your keys, so build the signer from a private key.
    const signer = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
    console.log("Using wallet:", signer.address);

    // Deploy the contract.
    const factory = new ethers.ContractFactory(
      artifact.abi,
      artifact.bytecode,
      signer
    );
    const contract = await factory.deploy();
    await contract.waitForDeployment();
    console.log("Deployed at:", await contract.getAddress());

    // Write data. Each call is a real transaction on Sepolia, so we wait.
    await (await contract.addNumber(10)).wait();
    await (await contract.addNumber(20)).wait();
    await (await contract.addNumber(30)).wait();

    // Read / show the whole array.
    const result = await contract.getNumbers();
    console.log("Array:", result.map((n) => Number(n)));
    // Expected: Array: [ 10, 20, 30 ]
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
})();
