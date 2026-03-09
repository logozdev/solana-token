import { describe, it, expect } from "vitest";
import {
  getAllocationAmounts,
  getAllocationForKey,
  getTotalSupplyWhole,
  getTotalSupplyRaw,
} from "./allocation.js";
import { TOTAL_SUPPLY_RAW } from "./constants.js";

describe("getAllocationAmounts", () => {
  it("returns all four buckets with whole and raw", () => {
    const a = getAllocationAmounts();
    expect(a.earlyBackers.whole).toBe(20_000_000);
    expect(a.treasury.whole).toBe(50_000_000);
    expect(a.demiurge.whole).toBe(15_000_000);
    expect(a.futureGrowth.whole).toBe(15_000_000);
    expect(a.earlyBackers.raw).toBe(20_000_000_000_000n);
    expect(a.treasury.raw).toBe(50_000_000_000_000n);
    expect(a.demiurge.raw).toBe(15_000_000_000_000n);
    expect(a.futureGrowth.raw).toBe(15_000_000_000_000n);
  });

  it("sum of raw amounts equals total supply", () => {
    const a = getAllocationAmounts();
    const sum =
      a.earlyBackers.raw +
      a.treasury.raw +
      a.demiurge.raw +
      a.futureGrowth.raw;
    expect(sum).toBe(BigInt(TOTAL_SUPPLY_RAW));
  });
});

describe("getAllocationForKey", () => {
  it("returns correct whole and raw for earlyBackers", () => {
    const a = getAllocationForKey("earlyBackers");
    expect(a.whole).toBe(20_000_000);
    expect(a.raw).toBe(20_000_000_000_000n);
  });

  it("returns correct whole and raw for treasury", () => {
    const a = getAllocationForKey("treasury");
    expect(a.whole).toBe(50_000_000);
    expect(a.raw).toBe(50_000_000_000_000n);
  });

  it("returns correct whole and raw for demiurge", () => {
    const a = getAllocationForKey("demiurge");
    expect(a.whole).toBe(15_000_000);
    expect(a.raw).toBe(15_000_000_000_000n);
  });

  it("returns correct whole and raw for futureGrowth", () => {
    const a = getAllocationForKey("futureGrowth");
    expect(a.whole).toBe(15_000_000);
    expect(a.raw).toBe(15_000_000_000_000n);
  });
});

describe("getTotalSupplyWhole", () => {
  it("returns 100 million", () => {
    expect(getTotalSupplyWhole()).toBe(100_000_000);
  });
});

describe("getTotalSupplyRaw", () => {
  it("returns 100M * 10^6 as bigint", () => {
    expect(getTotalSupplyRaw()).toBe(BigInt(TOTAL_SUPPLY_RAW));
  });
});
