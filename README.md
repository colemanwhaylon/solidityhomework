# Array Return Demo

Minimal Hardhat project that deploys a Solidity contract, adds numbers to an
array, and reads the whole array back. Built to answer one question: how do you
return, read, and show array data in Solidity.

## What is here

| File | Role |
|------|------|
| `contracts/ArrayReturnDemo.sol` | The contract. `getNumbers()` returns the whole array. |
| `scripts/main.js` | **Primary script.** Deploys to Sepolia, adds three numbers, reads the array. Run with `npm start`. |
| `scripts/deploy.js` | Same flow on the local in-memory chain. No real ETH. |
| `test/ArrayReturnDemo.test.js` | Unit tests. Run with no real ETH. |
| `hardhat.config.js` | Solidity version and Sepolia network config. |
| `.env.example` | Template for your secrets. Copy to `.env`. |

## Quick start (no wallet, no ETH)

Want to see it work in 10 seconds with zero setup? Run it on the local
in-memory chain:

```bash
npm install
npm run deploy:local
```

That prints `Array: [ 10, 20, 30 ]` — no `.env`, no wallet, no faucet needed.
Everything below is only for deploying to the public Sepolia testnet.

## Deploy to Sepolia: step by step

Follow these numbered steps to get a real deployment on the Sepolia testnet.
The "tokens" you spend are free, valueless test ETH.

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Create your secrets file** from the template:

   ```bash
   cp .env.example .env
   ```

3. **Generate a throwaway test wallet.** This prints a fresh private key and
   its address. Never use a wallet that holds real funds.

   ```bash
   node -e "const {Wallet}=require('ethers');const w=Wallet.createRandom();console.log('PRIVATE_KEY:',w.privateKey);console.log('ADDRESS:   ',w.address)"
   ```

4. **Fill in `.env`** with two values:
   - `PRIVATE_KEY=` the `PRIVATE_KEY` printed in step 3 (starts with `0x`).
   - `SEPOLIA_RPC_URL=` a Sepolia RPC endpoint. The easiest is a free, keyless
     public one — no signup:

     ```
     SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
     ```

     (You can also use your own Infura/Alchemy URL if you have one.)

5. **Get free test ETH** for the `ADDRESS` from step 3. Use the Google Cloud
   Web3 faucet — it just needs a Google login, no mainnet balance:

   **https://cloud.google.com/application/web3/faucet/ethereum/sepolia**

   Paste your address, request the drip, and wait for "Transaction complete!"
   You only need a tiny amount (0.001 ETH is enough).

   > Heads up: some other faucets (Alchemy's, Chainlink's) require your wallet
   > to already hold real ETH on Ethereum mainnet. The Google faucet above does
   > not, which is why it's the easy path for a brand-new wallet.

6. **Deploy and read the array:**

   ```bash
   npm start
   ```

## Commands

| Command | What it does | Needs `.env` / ETH? |
|---------|--------------|---------------------|
| `npm start` | Deploy to Sepolia, add numbers, read the array (`scripts/main.js`) | Yes |
| `npm run deploy:local` | Same flow on the local in-memory chain | No |
| `npm test` | Run the unit tests | No |
| `npm run compile` | Compile the contract only | No |

Expected output from `npm start`:

```text
user@host:~/solidityhomework$ npm start

> array-return-demo@1.0.0 start
> hardhat compile && node scripts/main.js

Nothing to compile
Using wallet: 0xYourWalletAddress...
Deployed at: 0xDeployedContractAddress...
Array: [ 10, 20, 30 ]
```

`npm run deploy:local` prints the same `Deployed at:` / `Array:` lines on the
local chain (no wallet line, since it uses a built-in test account).

## Notes

- `getNumbers()` is the one function that returns the entire array. The public
  `numbers` variable auto-generates a getter that only returns one element by
  index, like `numbers(0)`.
- Never commit your `.env` file. It holds your private key.
