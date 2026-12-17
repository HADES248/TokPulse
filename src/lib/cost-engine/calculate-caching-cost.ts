
import type { Workload } from "@/types/workload";
import type { AIModel } from "@/types/model";
import { calculateCurrentWorkloadCost } from "./calculate-current-cost";

export type CacheWriteDuration =
  | "5m"
  | "30m"
  | "1h"
  | "12h";

export interface CachingAssumptions {
  cacheHitRate: number;
  cacheWriteRate: number;
  writeDuration: CacheWriteDuration;
}

export function calculateCachingOptimizedCost(
  workload: Workload,
  model: AIModel,
  assumptions: CachingAssumptions
) {
  if (
    assumptions.cacheHitRate < 0 ||
    assumptions.cacheHitRate > 100 ||
    assumptions.cacheWriteRate < 0 ||
    assumptions.cacheWriteRate > 100
  ) {
    throw new Error("Caching rates must be between 0 and 100.");
  }

  const currentCost = calculateCurrentWorkloadCost(workload, model);
  const standardInputCost =
    (currentCost.inputTokensPerMonth / 1_000_000) *
    model.pricing.standard.inputPerMillion;

  const baselineTotalCost =
    standardInputCost + currentCost.outputCost;
  const cache = model.pricing.cache;

  if (
    !cache?.readInputPerMillion ||
    workload.repeatedInputPercentage <= 0 ||
    assumptions.cacheHitRate <= 0
  ) {
    return {
      ...currentCost,
      totalCost: baselineTotalCost,
      inputCost: standardInputCost,
      cachedTokens: 0,
      cacheMissTokens: 0,
      cacheWriteTokens: 0,
      cacheReadCost: 0,
      cacheWriteCost: 0,
      cacheSavings: 0,
      optimizedTotalCost: baselineTotalCost,
    };
  }

  const cacheableTokens =
    currentCost.inputTokensPerMonth *
    (workload.repeatedInputPercentage / 100);

  const cachedTokens =
    cacheableTokens * (assumptions.cacheHitRate / 100);

  const cacheMissTokens = cacheableTokens - cachedTokens;

  const normalInputTokens =
    currentCost.inputTokensPerMonth - cacheableTokens;

  const normalInputCost =
    (normalInputTokens / 1_000_000) *
    model.pricing.standard.inputPerMillion;

  const cacheReadCost =
    (cachedTokens / 1_000_000) *
    cache.readInputPerMillion;

  const cacheMissCost =
    (cacheMissTokens / 1_000_000) *
    model.pricing.standard.inputPerMillion;

  const writeRate =
    assumptions.writeDuration === "5m"
      ? cache.write5mPerMillion
      : assumptions.writeDuration === "30m"
        ? cache.write30mPerMillion
        : assumptions.writeDuration === "1h"
          ? cache.write1hPerMillion
          : cache.write12hPerMillion;

  const cacheWriteTokens =
    cacheableTokens * (assumptions.cacheWriteRate / 100);

  const cacheWriteCost = writeRate
    ? (cacheWriteTokens / 1_000_000) * writeRate
    : 0;

  const optimizedInputCost =
    normalInputCost +
    cacheReadCost +
    cacheMissCost +
    cacheWriteCost;

  const optimizedTotalCost =
    optimizedInputCost + currentCost.outputCost;

  return {
    ...currentCost,
    totalCost: baselineTotalCost,
    inputCost: standardInputCost,
    cachedTokens,
    cacheMissTokens,
    cacheWriteTokens,
    cacheReadCost,
    cacheWriteCost,
    cacheSavings: baselineTotalCost - optimizedTotalCost,
    optimizedTotalCost,
  };
}
