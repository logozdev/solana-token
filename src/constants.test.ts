import { describe, it, expect } from "vitest";
import {
  DECIMALS,
  TOTAL_SUPPLY_WHOLE,
  TOTAL_SUPPLY_RAW,
  SYMBOL,
  NAME,
  METADATA_URI,
  ALLOCATION,
  BURN_FRACTION,
  DISCOUNT_FRACTION,
} from "./constants.js";

describe("constants", () => {
  it("DECIMALS is 6", () => {
    expect(DECIMALS).toBe(6);
  });

  it("TOTAL_SUPPLY_WHOLE is 100 million", () => {
    expect(TOTAL_SUPPLY_WHOLE).toBe(100000000);
  });

  it("TOTAL_SUPPLY_RAW equals 100M * 10^6", () => {
    expect(TOTAL_SUPPLY_RAW).toBe(100000000 * 1000000);
  });

  it("SYMBOL is LOGOZ", () => {
    expect(SYMBOL).toBe("LOGOZ");
  });

  it("NAME is Logoz", () => {
    expect(NAME).toBe("Logoz");
  });

  it("METADATA_URI points to logoz.dev token JSON", () => {
    expect(METADATA_URI).toBe("https://logoz.dev/meta/token.json");
  });

  it("ALLOCATION percentages sum to 1", () => {
    const sum =
      ALLOCATION.earlyBackers +
      ALLOCATION.treasury +
      ALLOCATION.demiurge +
      ALLOCATION.futureGrowth;
    expect(sum).toBe(1);
  });

  it("BURN_FRACTION is 0.1", () => {
    expect(BURN_FRACTION).toBe(0.1);
  });

  it("DISCOUNT_FRACTION is 0.1", () => {
    expect(DISCOUNT_FRACTION).toBe(0.1);
  });
});
