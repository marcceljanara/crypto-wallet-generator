import inquirer from "inquirer";
import chalk from "chalk";
import { generateEthereumWallet } from "./ethereum";
import { generateBitcoinWallet } from "./bitcoin";
import { saveToFile } from "./utils/file";
import { encryptJSON } from "./encrypt";

async function main() {
  console.log(chalk.cyan("\n🚀 Multi-Chain Crypto Wallet Generator\n"));

  const { network } = await inquirer.prompt([
    {
      type: "list",
      name: "network",
      message: "Select network to generate wallet:",
      choices: ["Ethereum", "Bitcoin", "Both"],
    },
  ]);

  const { password } = await inquirer.prompt([
    {
      type: "password",
      name: "password",
      message: "Enter password to encrypt (optional):",
      mask: "*",
    },
  ]);

  let mnemonic: string | undefined;
  let wallets: any[] = [];

  if (network === "Ethereum" || network === "Both") {
    const eth = generateEthereumWallet(mnemonic);
    mnemonic = eth.mnemonic;
    wallets.push(eth);
  }

  if (network === "Bitcoin" || network === "Both") {
    const btc = generateBitcoinWallet(mnemonic);
    mnemonic = btc.mnemonic;
    wallets.push(btc);
  }

  console.log(chalk.green("\n🎉 Wallet(s) Generated:\n"));
  console.table(wallets.map(w => ({
    network: w.network,
    address: w.address,
    derivationPath: w.derivationPath,
  })));

  const dataToSave = { mnemonic, wallets };

  const { save } = await inquirer.prompt([
    {
      type: "confirm",
      name: "save",
      message: "Save to encrypted JSON file?",
      default: true,
    },
  ]);

  if (save) {
    const output = password
      ? encryptJSON(dataToSave, password)
      : JSON.stringify(dataToSave, null, 2);
    const filename = `wallet_${network.toLowerCase()}.json`;
    saveToFile(filename, output);
  }

  console.log(chalk.yellow("\n⚠️ Remember: Never share your mnemonic or private key!\n"));
}

main();
