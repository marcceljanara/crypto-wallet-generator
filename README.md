# 🔐 Multi-Chain Crypto Wallet Generator (TypeScript)

A simple CLI tool to **generate Bitcoin and Ethereum wallets** using the same BIP39 mnemonic phrase.  
Built with **TypeScript**, this project demonstrates how to generate, encrypt, and save wallet data securely.

---

## 🚀 Features

✅ Generate wallets for:
- **Ethereum**
- **Bitcoin**
- Or **Both** simultaneously (with shared mnemonic phrase)

✅ Automatically derives:
- Mnemonic phrase (12 words)
- Public and private keys
- Derivation path per network

✅ Encryption:
- Optionally encrypt output JSON file using **AES encryption (CryptoJS)**

✅ Command Line Interface (CLI):
- Interactive wallet generation via **Inquirer**
- Colorful output with **Chalk**
- Saves output to `wallet_ethereum.json`, `wallet_bitcoin.json`, or `wallet_both.json`

---

## 🧠 Tech Stack

| Layer | Library / Framework |
|-------|----------------------|
| CLI | [Inquirer](https://www.npmjs.com/package/inquirer), [Chalk](https://www.npmjs.com/package/chalk) |
| Ethereum Wallet | [ethers.js](https://docs.ethers.org/v6/) |
| Bitcoin Wallet | [bip32](https://www.npmjs.com/package/bip32), [bip39](https://www.npmjs.com/package/bip39), [bitcoinjs-lib](https://github.com/bitcoinjs/bitcoinjs-lib), [tiny-secp256k1](https://www.npmjs.com/package/tiny-secp256k1) |
| Encryption | [crypto-js](https://www.npmjs.com/package/crypto-js) |
| File System | [fs-extra](https://www.npmjs.com/package/fs-extra) |
| Language | TypeScript (compiled to JavaScript) |

---

## 📦 Installation

Clone this repository and install dependencies:

```bash
git clone https://github.com/yourusername/crypto-wallet-generator.git
cd crypto-wallet-generator
npm install
```
Build TypeScript to JavaScript:
```bash
npm run build
```
Run the program:
```bash
npm start
```
## 🧩 Usage

When running the CLI, you’ll be prompted for:
### 1. Network selection
```bash
? Select network to generate wallet:
  ▸ Ethereum
    Bitcoin
    Both
```
### 2. Password (optional) — used to encrypt the wallet file.
### 3. Save confirmation — whether to save the generated data to a JSON file.

## 🪙 Example Output
```bash
🚀 Multi-Chain Crypto Wallet Generator

? Select network to generate wallet: Both
? Enter password to encrypt (optional): ********

🎉 Wallet(s) Generated:

┌─────────┬───────────┬───────────────────────────────────────────┬──────────────────────────┐
│ (index) │ network   │ address                                   │ derivationPath           │
├─────────┼───────────┼───────────────────────────────────────────┼──────────────────────────┤
│ 0       │ Ethereum  │ 0xAbC123...789                            │ m/44'/60'/0'/0/0         │
│ 1       │ Bitcoin   │ bc1qxyz...456                             │ m/44'/0'/0'/0/0          │
└─────────┴───────────┴───────────────────────────────────────────┴──────────────────────────┘

✅ Saved to wallet_both.json
⚠️ Remember: Never share your mnemonic or private key!
```
## 🔒 Encryption
Wallet data can be optionally encrypted using AES via CryptoJS. Example of encrypted file (wallet_ethereum.json):
```bash
"U2FsdGVkX19vn7Z5h8o1N8hkYZ1lq2ySgVq9Wl8+Fho+3Vdd8..."
```
To decrypt programmatically:
```bash
import { decryptJSON } from "./encrypt";

const decrypted = decryptJSON(encryptedString, "your-password");
console.log(decrypted);
```
## 🧰 Project Structure
```bash
src/
├── index.ts            # Main CLI entry point
├── ethereum.ts         # Ethereum wallet generation logic
├── bitcoin.ts          # Bitcoin wallet generation logic
├── encrypt.ts          # AES encrypt/decrypt utilities
├── utils/
│   └── file.ts         # File save helper
└── types.ts            # (Optional) shared types
```
## 🧪 Scripts
```bash
| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm run build` | Compile TypeScript → JavaScript |
| `npm start`     | Run compiled CLI tool           |
| `npm test`      | Run Jest test suite             |
```

## ⚠️ Security Notice
- This project is for educational and development purposes only.

- Do NOT use these wallets for storing real cryptocurrency.

- Always keep your mnemonic phrase and private keys safe and offline.

## 🧑‍💻 Author
Created with ❤️ Marccel Janara
