import { describe, expect, it } from "vitest";
import { generateRecommendations } from "./generate-recommendations";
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

describe("generateRecommendations", () => {
  it("returns recommendations with cost and savings information", () => {
    const results = generateRecommendations(workload);

    expect(results.length).toBeGreaterThan(0);

    for (const result of results) {
      expect(result.monthlyCost).toBeGreaterThanOrEqual(0);
      expect(typeof result.monthlySavings).toBe("number");
      expect(typeof result.savingsPercentage).toBe("number");
    }
  });

  it("identifies the current model", () => {
    const results = generateRecommendations(workload);

    const currentModel = results.find((result) => result.isCurrentModel);

    expect(currentModel).toBeDefined();
    expect(currentModel?.modelId).toBe(workload.modelId);
  });

  it("sorts recommendations from cheapest to most expensive", () => {
    const results = generateRecommendations(workload);

    for (let i = 1; i < results.length; i++) {
      expect(results[i].monthlyCost).toBeGreaterThanOrEqual(
        results[i - 1].monthlyCost
      );
    }
  });

  it("calculates savings against the current model", () => {
    const results = generateRecommendations(workload);

    const currentModel = results.find((result) => result.isCurrentModel);

    expect(currentModel?.monthlySavings).toBeCloseTo(0);
    expect(currentModel?.savingsPercentage).toBeCloseTo(0);
  });
});