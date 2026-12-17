import { describe, expect, it } from "vitest";
import { calculateCurrentWorkloadCost } from "./calculate-current-cost";
import { getModelById } from "@/lib/models/model-catalog";
import type { Workload } from "@/types/workload";

const model = getModelById("gpt-6.2-sol");

if (!model) {
  throw new Error("Test model not found in catalogue");
}

const workload: Workload = {
  id: "test-1",
  name: "Customer Support",
  providerId: model.providerId,
  modelId: model.id,
  requestsPerMonth: 100_000,
  inputTokensPerRequest: 1_000,
  outputTokensPerRequest: 500,
  taskType: "chat",
  qualityRequirement: "good_enough",
  repeatedInputPercentage: 0,
  batchEligiblePercentage: 0,
};

describe("calculateCurrentWorkloadCost", () => {
  it("calculates input and output costs correctly", () => {
    const result = calculateCurrentWorkloadCost(
      workload,
      model
    );

    expect(result.inputTokensPerMonth).toBe(100_000_000);
    expect(result.outputTokensPerMonth).toBe(50_000_000);

    expect(result.inputCost).toBeCloseTo(200);
    expect(result.outputCost).toBeCloseTo(500);
    expect(result.totalCost).toBeCloseTo(700);
  });

  it("uses standard pricing regardless of repeated input percentage", () => {
    const repeatedWorkload = {
      ...workload,
      repeatedInputPercentage: 40,
    };

    const result = calculateCurrentWorkloadCost(
      repeatedWorkload,
      model
    );

    expect(result.normalInputCost).toBeCloseTo(200);
    expect(result.cachedInputCost).toBe(0);
    expect(result.cachedInputTokensPerMonth).toBe(0);
    expect(result.inputCost).toBeCloseTo(200);
  });
  
  it("returns zero cost for zero requests", () => {
    const result = calculateCurrentWorkloadCost(
      { ...workload, requestsPerMonth: 0 },
      model
    );

    expect(result.totalCost).toBe(0);
  });

  it("rejects a model from a different provider", () => {
    expect(() =>
      calculateCurrentWorkloadCost(
        workload,
        { ...model, providerId: "different-provider" }
      )
    ).toThrow(
      "The selected model does not belong to the workload provider."
    );
  });
});
