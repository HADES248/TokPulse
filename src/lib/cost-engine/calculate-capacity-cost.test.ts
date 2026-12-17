import { describe, expect, it } from "vitest";
import type { Workload } from "@/types/workload";
import { calculateCapacityOptimizedCost } from "./calculate-capacity-cost";

const workload: Workload = {
  id: "workload-1",
  name: "Customer support",
  providerId: "openai",
  modelId: "gpt-6.2-sol",
  requestsPerMonth: 100_000,
  inputTokensPerRequest: 1_000,
  outputTokensPerRequest: 500,
  taskType: "chat",
  qualityRequirement: "must_stay_frontier",
  repeatedInputPercentage: 0,
  batchEligiblePercentage: 0,
};

describe("calculateCapacityOptimizedCost", () => {
  it("applies a 20% committed capacity discount", () => {
    const result = calculateCapacityOptimizedCost(workload);

    expect(result.capacityDiscountPercentage).toBe(20);
    expect(result.capacitySavings).toBeCloseTo(140);
    expect(result.optimizedTotalCost).toBeCloseTo(560);
  });

  it("returns zero savings when current spend is zero", () => {
    const result = calculateCapacityOptimizedCost({
      ...workload,
      requestsPerMonth: 0,
    });

    expect(result.capacitySavings).toBe(0);
    expect(result.optimizedTotalCost).toBe(0);
  });

  it("throws when the selected model does not exist", () => {
    expect(() =>
      calculateCapacityOptimizedCost({
        ...workload,
        modelId: "unknown-model",
      })
    ).toThrow("Model not found: unknown-model");
  });
});