import { BURN_FRACTION, DECIMALS } from "./constants.js";

/**
 * Given a LOGOZ payment amount (in whole units), returns the amount to burn (10%)
 * in whole units and in raw (smallest) units.
 * Rounds down to avoid over-burning.
 */
export function burnAmountFromPayment(paymentWhole: number): {
  burnWhole: number;
  burnRaw: bigint;
} {
  if (paymentWhole < 0 || !Number.isFinite(paymentWhole)) {
    throw new Error("Payment must be a non-negative finite number");
  }
  const burnWhole = Math.floor(paymentWhole * BURN_FRACTION);
  const burnRaw = BigInt(Math.floor(burnWhole * 10 ** DECIMALS));
  return { burnWhole, burnRaw };
}

/**
 * Given a LOGOZ payment in raw units, returns the raw amount to burn (10%).
 * Rounds down.
 */
export function burnAmountRawFromPaymentRaw(paymentRaw: bigint): bigint {
  if (paymentRaw < 0n) {
    throw new Error("Payment must be non-negative");
  }
  const burnRaw = (paymentRaw * BigInt(Math.floor(BURN_FRACTION * 1_000_000))) / 1_000_000n;
  return burnRaw;
}

/**
 * After burn, the remainder goes to the entity split (Ira / Logoz).
 * Returns remainder in whole and raw.
 */
export function remainderAfterBurn(paymentWhole: number): {
  remainderWhole: number;
  remainderRaw: bigint;
} {
  const { burnWhole } = burnAmountFromPayment(paymentWhole);
  const remainderWhole = paymentWhole - burnWhole;
  const remainderRaw = BigInt(Math.floor(remainderWhole * 10 ** DECIMALS));
  return { remainderWhole, remainderRaw };
}
