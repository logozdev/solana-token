import {
  DECIMALS,
  TOTAL_SUPPLY_WHOLE,
  TOTAL_SUPPLY_RAW,
  ALLOCATION,
} from "./constants.js";

export type AllocationKey = keyof typeof ALLOCATION;

export interface AllocationAmounts {
  earlyBackers: { whole: number; raw: bigint };
  treasury: { whole: number; raw: bigint };
  demiurge: { whole: number; raw: bigint };
  futureGrowth: { whole: number; raw: bigint };
}

/**
 * Returns allocation amounts in whole units and raw (smallest) units.
 * Percentages must sum to 100%; amounts sum to total supply.
 */
export function getAllocationAmounts(): AllocationAmounts {
  const rawPerBucket: Record<AllocationKey, bigint> = {
    earlyBackers: BigInt(0),
    treasury: BigInt(0),
    demiurge: BigInt(0),
    futureGrowth: BigInt(0),
  };

  for (const key of Object.keys(ALLOCATION) as AllocationKey[]) {
    const fraction = ALLOCATION[key];
    const raw = Math.floor(TOTAL_SUPPLY_RAW * fraction);
    rawPerBucket[key] = BigInt(raw);
  }

  return {
    earlyBackers: {
      whole: Number(rawPerBucket.earlyBackers) / 10 ** DECIMALS,
      raw: rawPerBucket.earlyBackers,
    },
    treasury: {
      whole: Number(rawPerBucket.treasury) / 10 ** DECIMALS,
      raw: rawPerBucket.treasury,
    },
    demiurge: {
      whole: Number(rawPerBucket.demiurge) / 10 ** DECIMALS,
      raw: rawPerBucket.demiurge,
    },
    futureGrowth: {
      whole: Number(rawPerBucket.futureGrowth) / 10 ** DECIMALS,
      raw: rawPerBucket.futureGrowth,
    },
  };
}

/**
 * Returns the allocation for a single bucket in whole and raw units.
 */
export function getAllocationForKey(key: AllocationKey): {
  whole: number;
  raw: bigint;
} {
  const fraction = ALLOCATION[key];
  const raw = Math.floor(TOTAL_SUPPLY_RAW * fraction);
  return {
    whole: raw / 10 ** DECIMALS,
    raw: BigInt(raw),
  };
}

/**
 * Total supply in whole units (for display/cli).
 */
export function getTotalSupplyWhole(): number {
  return TOTAL_SUPPLY_WHOLE;
}

/**
 * Total supply in raw units (for SPL mint).
 */
export function getTotalSupplyRaw(): bigint {
  return BigInt(TOTAL_SUPPLY_RAW);
}
