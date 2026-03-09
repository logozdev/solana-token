# LOGOZ Token — Security & Exemplary Deployment

Production-grade Solana token deployment: security, upgradeability, and DEX/marketplace compatibility.

---

## 1. Security Principles

### 1.1 Mint & Supply

| Control | Setting | Rationale |
|--------|---------|-----------|
| **Mint authority** | Revoked after initial mint | No one can ever mint more LOGOZ; supply is fixed at 100M. |
| **Freeze authority** | Disabled (null) | No single party can freeze holder accounts; required for DEX/marketplace trust. |
| **Decimals** | 6 | Fixed at creation; sufficient precision, avoids decimal exhaustion on burns. |

### 1.2 Key & Custody

- **Deployer keypair:** Use a dedicated keypair for deployment, not a long-term hot wallet. After mint + metadata creation, revoke mint authority and (optionally) transfer metadata update authority to multisig.
- **Treasury (50%) and Future Growth (15%):** Must be held by **Squads multisig** (or equivalent). No single keypair should hold the majority of supply.
- **Metadata update authority:** Hold in **Squads** so logo/URI/description can be updated only with consensus. Never leave it on a single hot wallet long-term.
- **Secrets:** No keypairs or .env with private keys in the repo. Use `SOLANA_KEYPAIR` env pointing to a local file, or hardware/KMS in production.

### 1.3 Burn

- **10% of LOGOZ payments** are burned. Use a single, documented burn flow (e.g. send to a designated burn address or Token-2022 burn). Document the address/flow in this repo and in the litepaper.

---

## 2. Token Program: Legacy vs Token-2022

| Aspect | Legacy (TOKEN_PROGRAM_ID) | Token-2022 (TOKEN_2022_PROGRAM_ID) |
|--------|---------------------------|-------------------------------------|
| **DEX / aggregator support** | Universal (Jupiter, Raydium, Orca, etc.). | Broad support; some UIs still treat legacy as default. |
| **Metadata** | Separate Metaplex metadata account (standard). | Can use built-in Token Metadata extension (on-chain) or still use Metaplex. |
| **Upgradeability** | Metadata update authority (Metaplex) = upgradeable logo/URI. | Same idea if using Metaplex; or extension metadata. |
| **Recommendation for LOGOZ** | **Use legacy SPL** for maximum compatibility with all DEXs and marketplaces. Set name/symbol/logo via **Metaplex Token Metadata** with update authority in multisig. |

If you later need Token-2022 features (e.g. transfer hooks, confidential transfers), you would deploy a new mint (new ticker or migration path) and document it; the initial exemplary deployment is legacy + Metaplex.

---

## 3. Metaplex Token Metadata (Required for DEXs & Marketplaces)

Explorers (Solscan, Birdeye), aggregators (Jupiter), and DEXs (Raydium, Orca) expect **Metaplex Token Metadata** for name, symbol, and image.

- **Create:** After the mint exists, create a **Metadata** account (Metaplex program) for that mint with:
  - **Name:** Logoz  
  - **Symbol:** LOGOZ  
  - **URI:** Permanent URL to a JSON file (e.g. `https://logoz.dev/meta/token.json`) containing name, symbol, description, image.  
- **Update authority:** Set to a **Squads multisig** (or deployer initially, then transfer to Squads). This gives you **upgradeable** metadata (fix logo, fix URI, add links) without changing the mint or supply.
- **Verified / creators:** For fungibles, optional; some marketplaces use verification. Prefer a single “creator” = your project’s verified identity if you use it.

Host the JSON at a stable URL (e.g. logoz.dev); avoid ephemeral or IPFS-only if you want maximum reliability for wallets/explorers.

---

## 4. Upgradeability

- **Mint & supply:** Not upgradeable (by design). Supply is fixed, mint authority revoked.
- **Metadata:** Upgradeable. **Update authority** (Metaplex) held by Squads allows you to:
  - Update URI (e.g. new logo, new description).  
  - Correct name/symbol if there was a typo (within Metaplex rules).  
Do not transfer update authority to an EOA; keep it in multisig.

---

## 5. DEX & Marketplace Checklist

Before or right after mainnet mint:

- [ ] **Metaplex metadata** created and **update authority** set to Squads (or secure multisig).
- [ ] **URI** points to a hosted JSON (e.g. `https://logoz.dev/meta/token.json`) with name, symbol, description, image; URL is stable and HTTPS.
- [ ] **Mint authority** revoked; **freeze authority** null.
- [ ] **Liquidity:** Create initial pool (e.g. LOGOZ/SOL) on Raydium or Orca; document pool address.
- [ ] **LP lock (optional but recommended):** Lock LP tokens in a timelock or dedicated program so the “Treasury” allocation used for LP cannot be withdrawn prematurely; document lock details.
- [ ] **Listing:** Submit mint + metadata to Jupiter (tokens get picked up when there’s liquidity), Birdeye, and any other frontends you care about; no extra “token submission” needed on many DEXs if metadata and pool exist.
- [ ] **Explorer:** Verify mint and metadata on Solscan/Birdeye so the ticker shows as LOGOZ and the logo appears.

---

## 6. Production Deployment Flow (Summary)

1. **Environment:** Use mainnet (or devnet for rehearsal). Keypair with enough SOL; no keys in repo.
2. **Create mint:** Legacy SPL, 6 decimals, supply 100M; mint to a designated custody ATA.
3. **Revoke mint authority** so no further minting is possible.
4. **Create Metaplex metadata** for the mint (name, symbol, URI); set **update authority** to Squads (or deployer, then transfer).
5. **Allocate** from custody to the four buckets (Early Backers, Treasury, Demiurge, Future Growth) per TOKENOMICS.md.
6. **Document** mint address, metadata address, update authority, and burn address/flow in this repo and on logoz.dev.
7. **Create liquidity** and optionally **lock LP**; then list / verify on explorers and aggregators as needed.

This gives you a secure, upgradeable (metadata), and DEX/marketplace-ready token deployment.
