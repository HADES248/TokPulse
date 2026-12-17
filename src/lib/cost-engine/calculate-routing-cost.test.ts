import { describe, expect, it } from "vitest";
import type { Workload } from "@/types/workload";
import { calculateRoutingOptimizedCost } from "./calculate-routing-cost";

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

describe("calculateRoutingOptimizedCost", () => {
  it("calculates the weighted cost of a traffic split", () => {
    const result = calculateRoutingOptimizedCost(
      workload,
      "gpt-6.2-sol",
      "gpt-6-luna",
      70
    );

    expect(result.primaryPercentage).toBe(70);
    expect(result.secondaryPercentage).toBe(30);

    // Primary: $700 × 70% = $490
    // Secondary: $35 × 30% = $10.50
    expect(result.optimizedTotalCost).toBeCloseTo(500.5);
    expect(result.routingSavings).toBeCloseTo(199.5);
  });

  it("supports routing 100% of traffic to the primary model", () => {
    const result = calculateRoutingOptimizedCost(
      workload,
      "gpt-6.2-sol",
      "gpt-6-luna",
      100
    );

    expect(result.optimizedTotalCost).toBeCloseTo(700);
    expect(result.secondaryPercentage).toBe(0);
  });

  it("supports routing 100% of traffic to the secondary model", () => {
    const result = calculateRoutingOptimizedCost(
      workload,
      "gpt-6.2-sol",
      "gpt-6-luna",
      0
    );

    expect(result.optimizedTotalCost).toBeCloseTo(35);
    expect(result.primaryPercentage).toBe(0);
  });

  it("rejects percentages outside the 0–100 range", () => {
    expect(() =>
      calculateRoutingOptimizedCost(
        workload,
        "gpt-6.2-sol",
        "gpt-6-luna",
        110
      )
    ).toThrow("Primary percentage must be between 0 and 100.");
  });
});