import { describe, expect, it } from "vitest";
import { getRecommendedModels } from "./model-catalog";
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
  qualityRequirement: "must_stay_frontier",
  repeatedInputPercentage: 40,
  batchEligiblePercentage: 20,
};

describe("getRecommendedModels", () => {
  it("returns only frontier models when frontier quality is required", () => {
    const results = getRecommendedModels(workload);

    expect(results.length).toBeGreaterThan(0);

    expect(
      results.every((model) => model.qualityTier === "frontier")
    ).toBe(true);
  });

  it("includes mid-tier models when good enough quality is acceptable", () => {
    const results = getRecommendedModels({
      ...workload,
      qualityRequirement: "good_enough",
    });

    expect(results.some((model) => model.qualityTier === "mid_tier")).toBe(
      true
    );
  });

  it("includes small models when cheapest that works is selected", () => {
    const results = getRecommendedModels({
      ...workload,
      qualityRequirement: "cheapest_that_works",
    });

    expect(results.some((model) => model.qualityTier === "small")).toBe(true);
  });

  it("sorts models from lower to higher quality tier", () => {
    const results = getRecommendedModels({
      ...workload,
      qualityRequirement: "cheapest_that_works",
    });

    const qualityOrder = {
      small: 1,
      mid_tier: 2,
      frontier: 3,
    };

    for (let i = 1; i < results.length; i++) {
      const previousTier =
        results[i - 1].taskQuality?.[workload.taskType] ??
        results[i - 1].qualityTier;

      const currentTier =
        results[i].taskQuality?.[workload.taskType] ??
        results[i].qualityTier;

      expect(qualityOrder[previousTier]).toBeLessThanOrEqual(
        qualityOrder[currentTier]
      );
    }
  });
});