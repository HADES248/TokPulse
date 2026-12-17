
import { describe, expect, it } from "vitest";
import { calculateCachingOptimizedCost } from "./calculate-caching-cost";
import { getModelById } from "@/lib/models/model-catalog";
import type { Workload } from "@/types/workload";

const workload: Workload = {
  id: "test-1",
  name: "Customer Support",
  providerId: "openai",
  modelId: "gpt-6.2-sol",
  requestsPerMonth: 100_000,
  inputTokensPerRequest: 1_000,
  outputTokensPerRequest: 500,
  taskType: "chat",
  qualityRequirement: "good_enough",
  repeatedInputPercentage: 40,
  batchEligiblePercentage: 0,
};

const model = getModelById("gpt-6.2-sol");

if (!model) {
  throw new Error("Test model not found");
}

describe("calculateCachingOptimizedCost", () => {
  it("reduces cost when cached input tokens are read without write costs", () => {
    const result = calculateCachingOptimizedCost(
      workload,
      model,
      { cacheHitRate: 80, cacheWriteRate: 0, writeDuration: "5m", }
    );

    expect(result.cacheSavings).toBeGreaterThan(0);
    expect(result.optimizedTotalCost).toBeLessThan(result.totalCost);
  });

  it("returns unchanged cost when the workload has no repeated input", () => {
    const result = calculateCachingOptimizedCost(
      { ...workload, repeatedInputPercentage: 0 },
      model,
      { cacheHitRate: 80, cacheWriteRate: 0,writeDuration: "5m", }
    );

    expect(result.cacheSavings).toBe(0);
    expect(result.optimizedTotalCost).toBeCloseTo(result.totalCost);
  });

  it("returns unchanged cost when cache hit rate is zero", () => {
    const result = calculateCachingOptimizedCost(
      workload,
      model,
      { cacheHitRate: 0, cacheWriteRate: 0,writeDuration: "5m", }
    );

    expect(result.cacheSavings).toBe(0);
    expect(result.optimizedTotalCost).toBeCloseTo(result.totalCost);
  });

  it("includes cache write costs when a write rate is available", () => {
    const result = calculateCachingOptimizedCost(
      workload,
      model,
      { cacheHitRate: 80, cacheWriteRate: 20,writeDuration: "30m", }
    );

    expect(result.cacheWriteCost).toBeGreaterThan(0);
    expect(result.cacheWriteTokens).toBeGreaterThan(0);
  });

  it("rejects cache rates outside the valid percentage range", () => {
    expect(() =>
      calculateCachingOptimizedCost(
        workload,
        model,
        { cacheHitRate: 120, cacheWriteRate: 0,writeDuration: "5m", }
      )
    ).toThrow("Caching rates must be between 0 and 100.");
  });

  it("does not apply caching when the model has no cache pricing", () => {
    const modelWithoutCache = {
      ...model,
      pricing: {
        ...model.pricing,
        cache: undefined,
      },
    };

    const result = calculateCachingOptimizedCost(
      workload,
      modelWithoutCache,
      { cacheHitRate: 80, cacheWriteRate: 20,writeDuration: "5m", }
    );

    expect(result.cacheSavings).toBe(0);
    expect(result.optimizedTotalCost).toBeCloseTo(result.totalCost);
  });
});
