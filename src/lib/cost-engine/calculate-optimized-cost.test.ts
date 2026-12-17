
import { describe, expect, it } from "vitest";
import { calculateOptimizedCost } from "./calculate-optimized-cost";
import type { Workload } from "@/types/workload";

const workload: Workload = {
  id: "combined-test",
  name: "Customer Support",
  providerId: "openai",
  modelId: "gpt-6.2-sol",
  requestsPerMonth: 1000,
  inputTokensPerRequest: 10000,
  outputTokensPerRequest: 2000,
  taskType: "chat",
  qualityRequirement: "cheapest_that_works",
  repeatedInputPercentage: 50,
  batchEligiblePercentage: 50,
};

const baseOptions = {
  useRouting: false,
  useCaching: false,
  useBatch: false,
  useCapacity: false,
};

describe("calculateOptimizedCost", () => {
  it("returns baseline cost when no optimization is enabled", () => {
    const result = calculateOptimizedCost(workload, baseOptions);

    expect(result.currentMonthlyCost).toBeCloseTo(40);
    expect(result.optimizedMonthlyCost).toBeCloseTo(40);
    expect(result.totalSavings).toBeCloseTo(0);
  });

  it("applies caching savings when caching is enabled", () => {
    const result = calculateOptimizedCost(workload, {
      ...baseOptions,
      useCaching: true,
      cacheHitRate: 80,
      cacheWriteRate: 0,
      cacheWriteDuration: "30m",
    });

    expect(result.cachingSavings).toBeGreaterThan(0);
    expect(result.optimizedMonthlyCost).toBeLessThan(40);
  });

  it("applies batch savings when batch is enabled", () => {
    const result = calculateOptimizedCost(workload, {
      ...baseOptions,
      useBatch: true,
    });

    expect(result.batchSavings).toBeGreaterThan(0);
    expect(result.optimizedMonthlyCost).toBeLessThan(40);
  });

  it("combines caching and batch without double-counting cached input", () => {
    const cachingOnly = calculateOptimizedCost(workload, {
      ...baseOptions,
      useCaching: true,
      cacheHitRate: 80,
      cacheWriteRate: 0,
      cacheWriteDuration: "30m",
    });

    const combined = calculateOptimizedCost(workload, {
      ...baseOptions,
      useCaching: true,
      cacheHitRate: 80,
      cacheWriteRate: 0,
      cacheWriteDuration: "30m",
      useBatch: true,
    });

    expect(combined.cachingSavings).toBeCloseTo(
      cachingOnly.cachingSavings
    );
    expect(combined.batchSavings).toBeGreaterThan(0);
    expect(combined.optimizedMonthlyCost).toBeLessThan(
      cachingOnly.optimizedMonthlyCost
    );
  });

  it("applies capacity discount after other optimizations", () => {
    const result = calculateOptimizedCost(workload, {
      ...baseOptions,
      useCaching: true,
      cacheHitRate: 80,
      cacheWriteRate: 0,
      cacheWriteDuration: "30m",
      useBatch: true,
      useCapacity: true,
    });

    const beforeCapacity =
      result.currentMonthlyCost -
      result.cachingSavings -
      result.batchSavings;

    expect(result.capacitySavings).toBeCloseTo(
      beforeCapacity * 0.2
    );
    expect(result.optimizedMonthlyCost).toBeCloseTo(
      beforeCapacity * 0.8
    );
  });

  it("does not apply caching savings when the model has no cache pricing", () => {
    const result = calculateOptimizedCost(
      {
        ...workload,
        providerId: "groq",
        modelId: "qwen/qwen3.8-27b",
      },
      {
        ...baseOptions,
        useCaching: true,
        cacheHitRate: 80,
        cacheWriteRate: 0,
        cacheWriteDuration: "30m",
      }
    );

    expect(result.cachingSavings).toBe(0);
  });

  it("does not produce negative optimized cost", () => {
    const result = calculateOptimizedCost(workload, {
      ...baseOptions,
      useCaching: true,
      cacheHitRate: 100,
      cacheWriteRate: 0,
      useBatch: true,
      useCapacity: true,
    });

    expect(result.optimizedMonthlyCost).toBeGreaterThanOrEqual(0);
  });

  it("integrates routing into the combined calculator", () => {
    const result = calculateOptimizedCost(workload, {
      ...baseOptions,
      useRouting: true,
      primaryModelId: "gpt-6.2-sol",
      secondaryModelId: "gpt-6-luna",
      primaryPercentage: 70,
    });

    expect(result.routing).not.toBeNull();
    expect(result.routing?.primaryPercentage).toBe(70);
    expect(result.routing?.secondaryPercentage).toBe(30);
    expect(result.optimizedMonthlyCost).toBeGreaterThan(0);
  });

  it("uses the original selected model as the routing baseline", () => {
    const result = calculateOptimizedCost(workload, {
      ...baseOptions,
      useRouting: true,
      primaryModelId: "gpt-6.2-sol",
      secondaryModelId: "gpt-6-luna",
      primaryPercentage: 70,
    });

    expect(result.currentMonthlyCost).toBeCloseTo(40);
    expect(result.routingSavings).toBeDefined();
  });

  it("rejects routing percentages outside the valid range", () => {
    expect(() =>
      calculateOptimizedCost(workload, {
        ...baseOptions,
        useRouting: true,
        primaryModelId: "gpt-6.2-sol",
        secondaryModelId: "gpt-6-luna",
        primaryPercentage: 120,
      })
    ).toThrow("Primary percentage must be between 0 and 100.");
  });

  it("rejects routing models that do not meet the quality requirement", () => {
    expect(() =>
      calculateOptimizedCost(
        {
          ...workload,
          qualityRequirement: "good_enough",
        },
        {
          ...baseOptions,
          useRouting: true,
          primaryModelId: "gpt-6.2-sol",
          secondaryModelId: "gpt-6-luna",
          primaryPercentage: 70,
        }
      )
    ).toThrow(
      "Routing models must meet the workload's quality requirement."
    );
  });
});
