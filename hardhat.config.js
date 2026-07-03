require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

// Only pass the key to Hardhat if it looks like a real 32-byte key (0x + 64
// hex chars). A missing or placeholder key then just disables Sepolia instead
// of breaking every command, including local compile and test.
const PRIVATE_KEY = process.env.PRIVATE_KEY || "";
const accounts = /^0x[0-9a-fA-F]{64}$/.test(PRIVATE_KEY) ? [PRIVATE_KEY] : [];

module.exports = {
  solidity: "0.8.20",
  networks: {
    // Local in-memory chain. No setup needed.
    hardhat: {},

    // Sepolia public testnet. Reads secrets from your .env file.
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "",
      accounts,
    },
  },
};
