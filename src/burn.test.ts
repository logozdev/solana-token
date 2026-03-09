import { describe, it, expect } from "vitest";
import {
  burnAmountFromPayment,
  burnAmountRawFromPaymentRaw,
  remainderAfterBurn,
} from "./burn.js";
import { BURN_FRACTION } from "./constants.js";

describe("burnAmountFromPayment", () => {
  it("returns 10% of payment in whole and raw", () => {
    const r = burnAmountFromPayment(1000);
    expect(r.burnWhole).toBe(100);
    expect(r.burnRaw).toBe(100_000_000n); // 100 * 10^6
  });

  it("rounds down for non-integer result", () => {
    const r = burnAmountFromPayment(1);
    expect(r.burnWhole).toBe(0);
    expect(r.burnRaw).toBe(0n);
  });

  it("returns zero for zero payment", () => {
    const r = burnAmountFromPayment(0);
    expect(r.burnWhole).toBe(0);
    expect(r.burnRaw).toBe(0n);
  });

  it("throws for negative payment", () => {
    expect(() => burnAmountFromPayment(-1)).toThrow("non-negative");
  });

  it("throws for NaN", () => {
    expect(() => burnAmountFromPayment(Number.NaN)).toThrow("finite");
  });
});

describe("burnAmountRawFromPaymentRaw", () => {
  it("returns 10% of raw payment", () => {
    const raw = 1_000_000_000_000n; // 1M LOGOZ (6 decimals)
    expect(burnAmountRawFromPaymentRaw(raw)).toBe(100_000_000_000n);
  });

  it("throws for negative", () => {
    expect(() => burnAmountRawFromPaymentRaw(-1n)).toThrow("non-negative");
  });
});

describe("remainderAfterBurn", () => {
  it("remainder + burn = payment", () => {
    const payment = 500;
    const rem = remainderAfterBurn(payment);
    const burn = burnAmountFromPayment(payment);
    expect(rem.remainderWhole + burn.burnWhole).toBe(payment);
    expect(rem.remainderRaw + burn.burnRaw).toBe(
      BigInt(Math.floor(payment * 1_000_000))
    );
  });

  it("remainder is 90% of payment for 1000", () => {
    const rem = remainderAfterBurn(1000);
    expect(rem.remainderWhole).toBe(900);
  });
});
