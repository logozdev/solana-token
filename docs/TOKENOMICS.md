# LOGOZ Token — Tokenomics Specification (Solana)

Canonical allocation and rules for the $LOGOZ SPL token. Aligned with [docs/LITEPAPER.md](../docs/LITEPAPER.md).

---

## 1. On-Chain Parameters

| Parameter | Value | Notes |
|-----------|--------|--------|
| **Symbol** | LOGOZ | Ticker; reserve via deployment. |
| **Name** | Logoz | Display name in wallets/explorers. |
| **Total supply** | 100,000,000 LOGOZ | Fixed at mint; no future mint authority. |
| **Decimals** | 6 | 1 LOGOZ = 1_000_000 raw units. Avoids decimal exhaustion on burns. |
| **Mint authority** | Disabled after initial mint | No additional supply. |
| **Freeze authority** | Disabled | No freeze on holder accounts. |

---

## 2. Allocation (Percent of Total Supply)

| Allocation | % | Amount (LOGOZ) | Raw (6 decimals) | Custody / Vesting |
|------------|---|----------------|-------------------|-------------------|
| **Early Backers (Seed)** | 20% | 20,000,000 | 20_000_000_000_000 | Sold / distributed at TGE; no lock. |
| **Compute & Liquidity Reserve (Treasury)** | 50% | 50,000,000 | 50_000_000_000_000 | Squads Multisig. LP lock + threshold release for ops. |
| **The Demiurge (Founder)** | 15% | 15,000,000 | 15_000_000_000_000 | 1-year cliff, 2-year linear vest (off-chain or vesting program). |
| **Future Growth / A2A Treasury** | 15% | 15,000,000 | 15_000_000_000_000 | Squads or dedicated multisig; reserved for DAO/agent integrations. |

---

## 3. Treasury (50%) — Compute & Liquidity Reserve

- **Custody:** Single Squads Multisig (or split into two: one for LP, one for ops).
- **LP portion:** Permanently or long-term locked into DEX liquidity (e.g. Raydium/Orca) so the reserve is not treated as free circulating supply.
- **Ops portion:** Subject to a **threshold release** (e.g. max $X equivalent per month) used only for Logoz’s “life” (API, servers, tx fees). Implement via multisig rules or a simple vesting contract later.

---

## 4. Founder (15%) — The Demiurge

- **Vesting:** 1-year cliff, then 2-year linear vest (e.g. monthly unlocks).
- **Implementation:** Off-chain (scheduled transfers from a designated wallet) or an on-chain vesting program; document chosen approach in this repo.

---

## 5. Burn (10% of LOGOZ Payments)

- When services are paid in LOGOZ: **10% of that payment is burned** (removed from supply).
- **Mechanism:** Send tokens to a **burn address** (e.g. `TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA` is the SPL Token program; the standard is to burn by sending to a burn account or using Token-2022 burn extension). Document the chosen burn address/flow in this repo so it’s verifiable.

---

## 6. Revenue Splits (Reference)

- **Human-originated:** 90% Demiurge, 10% Logoz Treasury.
- **Agent-originated:** 70% Demiurge, 30% Logoz Treasury.
- Each side receives their share in LOGOZ when payment is in LOGOZ; no forced sell.

---

## 7. Checklist Before Mainnet Mint

- [ ] Mint created with 6 decimals, 100M supply, mint authority revoked after initial mint.
- [ ] Metadata (name, symbol, uri) set via Metaplex Token Metadata so explorers show LOGOZ.
- [ ] Allocation wallets/accounts created and funded per table above.
- [ ] Treasury multisig (Squads) created and addresses recorded.
- [ ] Burn address/flow documented and used consistently for the 10% service burn.
- [ ] Litepaper and logoz.dev updated with mint address and (optional) Solscan/Explorer link.
