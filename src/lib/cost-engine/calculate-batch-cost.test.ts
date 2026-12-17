import { describe, expect, it } from "vitest";
import { calculateBatchOptimizedCost } from "./calculate-batch-cost";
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
  repeatedInputPercentage: 0,
  batchEligiblePercentage: 20,
};

const model = getModelById("gpt-6.2-sol");

if (!model) {
  throw new Error("Test model not found");
}

describe("calculateBatchOptimizedCost", () => {
  it("reduces cost when batch processing is eligible", () => {
    const result = calculateBatchOptimizedCost(workload, model);

    expect(result.batchSavings).toBeGreaterThan(0);
    expect(result.optimizedTotalCost).toBeLessThan(result.totalCost);
  });

  it("returns unchanged cost when no requests are batch eligible", () => {
    const result = calculateBatchOptimizedCost(
      { ...workload, batchEligiblePercentage: 0 },
      model
    );

    expect(result.batchSavings).toBe(0);
    expect(result.optimizedTotalCost).toBeCloseTo(result.totalCost);
  });

  it("does not apply batch discounts when the model is not batch eligible", () => {
    const modelWithoutBatch = {
      ...model,
      pricing: {
        ...model.pricing,
        batch: {
          eligible: false,
        },
      },
    };

    const result = calculateBatchOptimizedCost(
      workload,
      modelWithoutBatch
    );

    expect(result.batchSavings).toBe(0);
    expect(result.optimizedTotalCost).toBeCloseTo(result.totalCost);
  });

  it("does not produce negative savings", () => {
    const result = calculateBatchOptimizedCost(workload, model);

    expect(result.batchSavings).toBeGreaterThanOrEqual(0);
  });
});