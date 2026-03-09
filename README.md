# LOGOZ Token (Solana)

SPL token for the Logoz ecosystem. This repo reserves the **LOGOZ** ticker on Solana and implements the tokenomics defined in the [Litepaper](../docs/LITEPAPER.md).

- **Network:** Solana (mainnet when ready; use devnet for testing).
- **Spec:** [TOKENOMICS.md](./TOKENOMICS.md) — supply, decimals, allocation, treasury, burn, vesting.
- **Security & deployment:** [SECURITY_AND_DEPLOYMENT.md](./SECURITY_AND_DEPLOYMENT.md) — exemplary deployment, DEX/marketplace checklist, upgradeability.
- **Code review:** [CODE_REVIEW.md](./CODE_REVIEW.md) — checklist before mainnet and for PRs.

---

## Test suite (≥80% coverage)

```bash
npm install
npm run test
```

Runs unit tests for constants, allocation math, and burn math; enforces 80% line/function/branch/statement coverage. See `src/*.test.ts`.

---

## Pre-commit hook

To run all tests and enforce 80% coverage on every commit (from the **logoz** repo root):

```bash
cd src/logoz-token
npm run install-hook
```

This installs a pre-commit hook that runs `npm run test` in `src/logoz-token` before any commit. If tests fail or coverage is below 80%, the commit is blocked.

---

## Devnet deploy

```bash
# Ensure Solana CLI is on devnet and keypair has devnet SOL (solana airdrop 2)
export SOLANA_KEYPAIR=~/.config/solana/id.json   # optional if using default
npm run deploy:devnet
```

Creates the mint, mints full supply to the payer’s ATA, revokes mint authority, and writes `addresses.devnet.json`. Set Metaplex metadata separately so the ticker shows as LOGOZ.

---

## Production-style deploy (mint + Metaplex metadata + revoke)

For an exemplary deployment with metadata in one run (devnet or mainnet):

```bash
export SOLANA_KEYPAIR=~/.config/solana/id.json
CLUSTER=devnet npm run deploy:production   # or CLUSTER=mainnet-beta
```

Creates legacy SPL mint, **Metaplex token metadata** (name, symbol, URI), mints full supply, then revokes mint authority. Writes `addresses.devnet.json` or `addresses.mainnet.json`. See [SECURITY_AND_DEPLOYMENT.md](./SECURITY_AND_DEPLOYMENT.md) for authority handover (e.g. metadata update authority → Squads) and DEX checklist.

---

## Quick reference

| Item | Value |
|------|--------|
| Symbol | LOGOZ |
| Total supply | 100,000,000 |
| Decimals | 6 |
| Mint (mainnet) | _TBD after deployment_ |

---

## Deploy (SPL Token)

Prerequisites: [Solana CLI](https://docs.solana.com/cli/install-cli-tools), [spl-token CLI](https://spl.solana.com/token#installing-the-spl-token-cli), wallet with SOL.

### 1. Create the mint (no mint extension; revoke mint authority after minting)

```bash
# Create token with 6 decimals (recommended for LOGOZ)
spl-token create-token --decimals 6

# Save the mint address from the output (e.g. 7xKX...)
```

### 2. Create supply and mint all tokens to your custody wallet

```bash
# Create token account for your wallet
spl-token create-account <MINT_ADDRESS>

# Mint full supply (100_000_000 * 10^6 = 100_000_000_000_000 raw)
spl-token mint <MINT_ADDRESS> 100000000 -- .

# Revoke mint authority so no one can mint more
spl-token authorize <MINT_ADDRESS> mint --disable
```

### 3. Add metadata (name, symbol, logo) — Metaplex

So wallets and explorers show **LOGOZ** and the correct name/logo:

- Use [Metaplex Token Metadata](https://developers.metaplex.com/token-metadata) (e.g. [Metaplex CLI](https://developers.metaplex.com/dev-tools/cli/toolbox/token-create) or [mpl-token-metadata](https://www.npmjs.com/package/@metaplex-foundation/mpl-token-metadata)) to set:
  - **name:** Logoz  
  - **symbol:** LOGOZ  
  - **uri:** e.g. `https://logoz.dev/meta/token.json` (JSON with name, symbol, description, image).

---

## Allocation After Mint

1. Transfer from the initial custody wallet into the designated allocation wallets (see [TOKENOMICS.md](./TOKENOMICS.md)):
   - Early Backers (20%): sale/distribution wallet or multisig.
   - Treasury (50%): Squads multisig.
   - Demiurge (15%): founder wallet or vesting contract.
   - Future Growth (15%): Squads or A2A multisig.
2. Lock LP portion of Treasury in DEX (e.g. Raydium) and document the threshold release for ops.
3. Document the **burn address/flow** used for the 10% burn on LOGOZ payments and keep it consistent.

---

## Burn (10% of LOGOZ payments)

- When a client pays in LOGOZ, 10% of that payment must be burned.
- **Option A:** Send that 10% to a dedicated burn wallet (e.g. new keypair with no private key held, or a known burn address).
- **Option B:** Use [Token-2022](https://spl.solana.com/token-2022) with the Burn extension and burn from the receiving account in your app/program.
- Document the chosen method and address in this repo and in the litepaper.

---

## Scripts (optional)

- `scripts/create-mint.sh` — Wrapper for steps 1–2 (mint + revoke authority); fill in mint address and wallet.
- `scripts/allocate.sh` — Example transfers for the four buckets; replace with your actual wallet addresses.

Add scripts as you lock in multisig and wallet addresses.
