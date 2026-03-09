# LOGOZ Token — Code Review Checklist

Use this checklist before mainnet deploy and for any PR touching token logic.

---

## 1. Tokenomics Correctness

- [ ] **Supply:** Total supply is exactly 100,000,000 LOGOZ (6 decimals); no mint authority after initial mint.
- [ ] **Allocation sum:** Early Backers 20% + Treasury 50% + Demiurge 15% + Future Growth 15% = 100%.
- [ ] **Burn:** 10% of any LOGOZ payment is burned; remainder split per revenue rules (Ira / Logoz); rounding is defined (e.g. floor) and consistent.
- [ ] **Constants:** Single source of truth in `src/constants.ts`; no magic numbers in allocation or burn logic.

## 2. Tests

- [ ] **Coverage:** `npm run test` passes with ≥80% line/function/branch/statement coverage.
- [ ] **Unit tests:** Constants, allocation amounts, and burn math have deterministic tests; edge cases (zero, negative, NaN) covered.
- [ ] **Integration:** Devnet deploy script runs successfully at least once (`npm run deploy:devnet` or equivalent); mint and ATA amounts match expected supply.

## 3. Solana / SPL

- [ ] **Mint:** Created with 6 decimals; mint authority revoked after initial mint; freeze authority not used (or explicitly disabled).
- [ ] **Metadata:** Name "Logoz", symbol "LOGOZ", and URI set via Metaplex (or equivalent) so explorers/wallets show correct ticker and info.
- [ ] **Keypair handling:** No keypair or secret committed; use env (e.g. `SOLANA_KEYPAIR`) or secure key store; `.gitignore` includes `addresses.json` and `*.keypair`.

## 4. Security & Ops

- [ ] **Treasury:** Allocation to Squads multisig (or documented custody); no single keypair holds the majority of supply long-term.
- [ ] **Burn:** Burn address or Token-2022 burn flow documented and used consistently for the 10% payment burn.
- [ ] **Vesting:** Founder 15% vesting (1y cliff, 2y linear) documented; implementation (off-chain or on-chain) agreed and recorded.

## 5. Docs & Repo

- [ ] **TOKENOMICS.md:** Matches code (supply, decimals, allocation %, burn %).
- [ ] **README:** Deploy steps (mint, metadata, allocation) and prereqs (CLI, RPC, keypair) are clear.
- [ ] **Litepaper / logoz.dev:** Mint address (and optional Explorer link) updated after mainnet deploy.

---

## Sign-off

| Role        | Name | Date |
|------------|------|------|
| Implementer |      |      |
| Reviewer   |      |      |
