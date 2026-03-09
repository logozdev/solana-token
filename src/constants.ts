/**
 * On-chain and tokenomics constants for LOGOZ SPL token.
 * Aligned with TOKENOMICS.md and the Litepaper.
 */

export const DECIMALS = 6;
export const TOTAL_SUPPLY_WHOLE = 100_000_000;
export const TOTAL_SUPPLY_RAW = TOTAL_SUPPLY_WHOLE * Math.pow(10, DECIMALS);

export const SYMBOL = "LOGOZ";
export const NAME = "Logoz";

/** URI for Metaplex token metadata JSON (name, symbol, description, image). */
export const METADATA_URI = "https://logoz.dev/meta/token.json";

/** Allocation as fraction of total supply (0-1). */
export const ALLOCATION = {
  earlyBackers: 0.2,
  treasury: 0.5,
  demiurge: 0.15,
  futureGrowth: 0.15,
} as const;

/** Fraction of a LOGOZ payment that is burned (0.10 = 10%). */
export const BURN_FRACTION = 0.1;

/** Fraction of a LOGOZ payment that is discount (0.10 = 10%). */
export const DISCOUNT_FRACTION = 0.1;
