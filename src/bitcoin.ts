// src/bitcoin.ts
import BIP32Factory, { BIP32Interface } from "bip32";
import * as ecc from "tiny-secp256k1";
import * as bip39 from "bip39";
import * as bitcoin from "bitcoinjs-lib";

// wrap tiny-secp256k1
const bip32 = BIP32Factory(ecc);

export type BitcoinWallet = {
  network: string;
  address: string;
  privateKeyWIF: string;
  publicKeyHex: string;
  xprv?: string;
  xpub?: string;
  mnemonic: string;
  derivationPath: string;
};

export function generateBitcoinWallet(
  mnemonic?: string,
  path = "m/44'/0'/0'/0/0",
): BitcoinWallet {
  const phrase = mnemonic ?? bip39.generateMnemonic();
  const seed = bip39.mnemonicToSeedSync(phrase);

  // create root from seed (network = bitcoin mainnet)
  const root: BIP32Interface = bip32.fromSeed(seed, bitcoin.networks.bitcoin);

  // optionally expose xprv/xpub
  const xprv = root.toBase58();
  const xpub = root.neutered().toBase58();

  // derive child
  const child: BIP32Interface = root.derivePath(path);

  // P2PKH address from public key
  const { address } = bitcoin.payments.p2pkh({
    pubkey: child.publicKey,
    network: bitcoin.networks.bitcoin,
  });

  return {
    network: "bitcoin",
    address: address ?? "",
    privateKeyWIF: child.toWIF(),
    publicKeyHex: child.publicKey.toString(),
    xprv,
    xpub,
    mnemonic: phrase,
    derivationPath: path,
  };
}
