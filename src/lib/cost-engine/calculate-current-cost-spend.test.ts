
import { describe, expect, it } from "vitest";
import { calculateCurrentMonthlySpend } from "./calculate-current-spend";
import type { Workload } from "@/types/workload";

const workloads: Workload[] = [
  {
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
  },
  {
    id: "test-2",
    name: "Document Summarisation",
    providerId: "openai",
    modelId: "gpt-6.2-sol",
    requestsPerMonth: 10_000,
    inputTokensPerRequest: 2_000,
    outputTokensPerRequest: 1_000,
    taskType: "summarisation",
    qualityRequirement: "good_enough",
    repeatedInputPercentage: 0,
    batchEligiblePercentage: 0,
  },
];

describe("calculateCurrentMonthlySpend", () => {
  it("aggregates spending across multiple workloads", () => {
    const result = calculateCurrentMonthlySpend(workloads);

    // First workload: $700
    // Second workload: $90
    expect(result.totalInputCost).toBeCloseTo(240);
    expect(result.totalOutputCost).toBeCloseTo(600);
    expect(result.totalMonthlyCost).toBeCloseTo(840);

    expect(result.workloads).toHaveLength(2);
  });

  it("returns zero spending for an empty workload list", () => {
    const result = calculateCurrentMonthlySpend([]);

    expect(result.totalInputCost).toBe(0);
    expect(result.totalOutputCost).toBe(0);
    expect(result.totalMonthlyCost).toBe(0);
    expect(result.workloads).toHaveLength(0);
  });

  it("rejects workloads with unknown model IDs", () => {
    expect(() =>
      calculateCurrentMonthlySpend([
        {
          ...workloads[0],
          modelId: "unknown-model",
        },
      ])
    ).toThrow("Model not found: unknown-model");
  });
});
