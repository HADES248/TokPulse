import { describe, expect, it } from "vitest";
import { estimateModelCost } from "./estimate-model-cost";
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
  batchEligiblePercentage: 0,
};

describe("estimateModelCost", () => {
  it("estimates cost using an alternative model's pricing", () => {
    const result = estimateModelCost(workload, "claude-sonnet-5-5");

    expect(result.modelId).toBe("claude-sonnet-5-5");
    expect(result.totalCost).toBeGreaterThan(0);
  });

  it("does not modify the original workload", () => {
    const originalProvider = workload.providerId;
    const originalModel = workload.modelId;

    estimateModelCost(workload, "claude-sonnet-5-5");

    expect(workload.providerId).toBe(originalProvider);
    expect(workload.modelId).toBe(originalModel);
  });

  it("throws an error for an unknown model", () => {
    expect(() => estimateModelCost(workload, "unknown-model")).toThrow(
      "Model not found: unknown-model"
    );
  });
});