/**
 * Exemplary LOGOZ deployment: legacy SPL mint + Metaplex metadata, then revoke mint authority.
 * Use for devnet rehearsal or mainnet when ready.
 *
 * Prereqs:
 *   - SOLANA_KEYPAIR (path to keypair JSON)
 *   - CLUSTER=devnet | mainnet-beta (default: devnet)
 *   - RPC URL optional: defaults to clusterApiUrl(CLUSTER)
 *
 * Usage: npx tsx scripts/deploy-production.ts
 */

import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { mplTokenMetadata } from "@metaplex-foundation/mpl-token-metadata";
import {
  createFungible,
  findMetadataPda,
} from "@metaplex-foundation/mpl-token-metadata";
import {
  createTokenIfMissing,
  findAssociatedTokenPda,
  mintTokensTo,
  setAuthority,
  AuthorityType,
} from "@metaplex-foundation/mpl-toolbox";
import {
  generateSigner,
  keypairIdentity,
  percentAmount,
  some,
} from "@metaplex-foundation/umi";
import { clusterApiUrl } from "@solana/web3.js";
import { DECIMALS, SYMBOL, NAME, METADATA_URI } from "../src/constants.js";
import { getTotalSupplyWhole } from "../src/allocation.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function getRpc(): string {
  const cluster =
    (process.env.CLUSTER as "devnet" | "mainnet-beta") || "devnet";
  return process.env.RPC ?? clusterApiUrl(cluster);
}

async function loadKeypair(umi: { eddsa: { createKeypairFromSecretKey: (k: Uint8Array) => { publicKey: { toBase58: () => string }; secretKey: Uint8Array } } }) {
  const pathEnv =
    process.env.SOLANA_KEYPAIR ?? process.env.HOME + "/.config/solana/id.json";
  const j = JSON.parse(fs.readFileSync(path.resolve(pathEnv), "utf-8"));
  return umi.eddsa.createKeypairFromSecretKey(new Uint8Array(j));
}

async function main() {
  const rpc = getRpc();
  const cluster = process.env.CLUSTER || "devnet";

  const umi = createUmi(rpc).use(mplTokenMetadata());
  const keypair = await loadKeypair(umi);
  umi.use(keypairIdentity(keypair));

  const supplyWhole = getTotalSupplyWhole();
  const supplyRaw = BigInt(supplyWhole) * BigInt(10 ** DECIMALS);

  console.log("LOGOZ production-style deploy");
  console.log("Cluster:", cluster);
  console.log("RPC:", rpc);
  console.log("Payer:", keypair.publicKey.toBase58());
  console.log("Supply (whole):", supplyWhole, "decimals:", DECIMALS);

  const mint = generateSigner(umi);

  // 1) Create mint + Metaplex metadata (mint authority = payer)
  await createFungible(umi, {
    mint,
    name: NAME,
    symbol: SYMBOL,
    uri: METADATA_URI,
    sellerFeeBasisPoints: percentAmount(0),
    decimals: some(DECIMALS),
  }).sendAndConfirm(umi);

  console.log("Mint created:", mint.publicKey);
  const [metadataPdaKey] = findMetadataPda(umi, { mint: mint.publicKey });
  console.log("Metadata PDA:", metadataPdaKey);

  // 2) Create payer ATA and mint full supply
  const ata = findAssociatedTokenPda(umi, {
    mint: mint.publicKey,
    owner: umi.identity.publicKey,
  });
  await createTokenIfMissing(umi, {
    mint: mint.publicKey,
    owner: umi.identity.publicKey,
  }).sendAndConfirm(umi);

  await mintTokensTo(umi, {
    mint: mint.publicKey,
    token: ata[0],
    amount: supplyRaw,
    mintAuthority: umi.identity,
  }).sendAndConfirm(umi);

  const ataAddress = ata[0];
  console.log("Minted", supplyWhole, "LOGOZ to", ataAddress);

  // 3) Revoke mint authority (supply fixed forever)
  await setAuthority(umi, {
    owned: mint.publicKey,
    owner: umi.identity.publicKey,
    authorityType: AuthorityType.MintTokens,
    newAuthority: null,
  }).sendAndConfirm(umi);

  console.log("Mint authority revoked");

  const outPath = path.join(__dirname, "..", "addresses.devnet.json");
  const mainnetPath = path.join(__dirname, "..", "addresses.mainnet.json");
  const out = cluster === "mainnet-beta" ? mainnetPath : outPath;

  const toBase58 = (p: { toBase58?: () => string } | string) =>
    typeof p === "string" ? p : (p as { toBase58: () => string }).toBase58?.();
  fs.writeFileSync(
    out,
    JSON.stringify(
      {
        network: cluster,
        mint: toBase58(mint.publicKey),
        metadataPda: toBase58(metadataPdaKey),
        payerAta: toBase58(ataAddress),
        updateAuthority: toBase58(umi.identity.publicKey),
        rpc,
      },
      null,
      2
    )
  );
  console.log("Wrote", out);
  console.log(
    "Next: transfer metadata update authority to Squads multisig (see SECURITY_AND_DEPLOYMENT.md)."
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
