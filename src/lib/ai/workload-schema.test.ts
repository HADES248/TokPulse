
import { describe, expect, it } from "vitest";
import { WorkloadExtractionSchema } from "./workload-schema";

const validResponse = {
  workloads: [
    {
      name: "Customer Support",
      providerId: "openai",
      modelId: "gpt-6.2-sol",
      requestsPerMonth: 50000,
      inputTokensPerRequest: 2000,
      outputTokensPerRequest: 500,
      taskType: "chat",
      qualityRequirement: "good_enough",
      repeatedInputPercentage: 40,
      batchEligiblePercentage: 20,
      inferredFields: [],
    },
  ],
};

describe("WorkloadExtractionSchema", () => {
  it("accepts a valid extracted workload", () => {
    const result = WorkloadExtractionSchema.safeParse(validResponse);

    expect(result.success).toBe(true);
  });

  it("rejects an invalid task type", () => {
    const result = WorkloadExtractionSchema.safeParse({
      workloads: [
        {
          ...validResponse.workloads[0],
          taskType: "invalid_task",
        },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects negative usage values", () => {
    const result = WorkloadExtractionSchema.safeParse({
      workloads: [
        {
          ...validResponse.workloads[0],
          requestsPerMonth: -100,
        },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects percentages outside the valid range", () => {
    const result = WorkloadExtractionSchema.safeParse({
      workloads: [
        {
          ...validResponse.workloads[0],
          repeatedInputPercentage: 150,
        },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("accepts missing provider and model as inferred values", () => {
    const result = WorkloadExtractionSchema.safeParse({
      workloads: [
        {
          ...validResponse.workloads[0],
          providerId: "",
          modelId: "",
          inferredFields: ["providerId", "modelId"],
        },
      ],
    });

    expect(result.success).toBe(true);
  });

  it("rejects an empty workload list", () => {
    const result = WorkloadExtractionSchema.safeParse({
      workloads: [],
    });

    expect(result.success).toBe(false);
  });
});
