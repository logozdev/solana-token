/**
 * Deploy LOGOZ SPL token on Solana devnet.
 * Prereqs: SOLANA_KEYPAIR (path or env), devnet SOL (airdrop if needed).
 * Usage: npx tsx scripts/deploy-devnet.ts
 */

import {
  Connection,
  Keypair,
  clusterApiUrl,
  PublicKey,
} from "@solana/web3.js";
import {
  createMint,
  createAccount,
  mintTo,
  setAuthority,
  AuthorityType,
  getMint,
  getAccount,
} from "@solana/spl-token";
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";
import { DECIMALS, SYMBOL, NAME } from "../src/constants.js";
import { getTotalSupplyWhole } from "../src/allocation.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEVNET = clusterApiUrl("devnet");

async function loadKeypair(): Promise<Keypair> {
  const pathEnv = process.env.SOLANA_KEYPAIR ?? process.env.HOME + "/.config/solana/id.json";
  const resolved = path.resolve(pathEnv);
  const j = JSON.parse(fs.readFileSync(resolved, "utf-8"));
  return Keypair.fromSecretKey(Uint8Array.from(j));
}

async function main() {
  const payer = await loadKeypair();
  const connection = new Connection(DEVNET, "confirmed");

  console.log("LOGOZ devnet deploy");
  console.log("Payer:", payer.publicKey.toBase58());
  console.log("Supply (whole):", getTotalSupplyWhole(), "DECIMALS:", DECIMALS);

  const supplyWhole = getTotalSupplyWhole();
  const supplyRaw = BigInt(supplyWhole) * BigInt(10 ** DECIMALS);

  const mint = await createMint(
    connection,
    payer,
    payer.publicKey,
    null,
    DECIMALS
  );
  console.log("Mint created:", mint.toBase58());

  const ata = await createAccount(connection, payer, mint, payer.publicKey);
  console.log("Token account:", ata.toBase58());

  await mintTo(connection, payer, mint, ata, payer, Number(supplyRaw));
  console.log("Minted", supplyWhole, "LOGOZ");

  await setAuthority(
    connection,
    payer,
    mint,
    payer.publicKey,
    AuthorityType.MintTokens,
    null
  );
  console.log("Mint authority revoked");

  const mintInfo = await getMint(connection, mint);
  const accInfo = await getAccount(connection, ata);
  console.log("Mint supply:", mintInfo.supply.toString());
  console.log("ATA amount:", accInfo.amount.toString());

  const outPath = path.join(__dirname, "..", "addresses.devnet.json");
  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        network: "devnet",
        mint: mint.toBase58(),
        payerAta: ata.toBase58(),
        rpc: DEVNET,
      },
      null,
      2
    )
  );
  console.log("Wrote", outPath);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
