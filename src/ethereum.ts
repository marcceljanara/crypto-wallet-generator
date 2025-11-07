import { ethers } from "ethers";
import * as bip39 from "bip39";

export function generateEthereumWallet(mnemonic?: string) {
  const phrase = mnemonic || bip39.generateMnemonic();
  const wallet = ethers.Wallet.fromPhrase(phrase);

  return {
    network: "Ethereum",
    address: wallet.address,
    privateKey: wallet.privateKey,
    mnemonic: phrase,
    derivationPath: "m/44'/60'/0'/0/0",
  };
}
