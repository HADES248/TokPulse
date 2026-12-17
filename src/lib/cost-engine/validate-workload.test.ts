import { describe, expect, it } from "vitest";
import { validateWorkload } from "./validate-workload";
import type { Workload } from "@/types/workload";

const validWorkload: Workload = {
  id: "test-1",
  name: "Customer Support",
  providerId: "openai",
  modelId: "gpt-6.2-sol",
  requestsPerMonth: 100_000,
  inputTokensPerRequest: 1_000,
  outputTokensPerRequest: 500,
  taskType: "chat",
  qualityRequirement: "good_enough",
  repeatedInputPercentage: 40,
  batchEligiblePercentage: 20,
};

describe("validateWorkload", () => {
  it("accepts a valid workload", () => {
    expect(validateWorkload(validWorkload)).toEqual([]);
  });

  it("rejects negative request and token counts", () => {
    const invalidWorkload = {
      ...validWorkload,
      requestsPerMonth: -1,
      inputTokensPerRequest: -100,
      outputTokensPerRequest: -50,
    };

    const errors = validateWorkload(invalidWorkload);

    expect(errors).toContain("Monthly requests cannot be negative.");
    expect(errors).toContain("Input tokens cannot be negative.");
    expect(errors).toContain("Output tokens cannot be negative.");
  });

  it("rejects percentages outside the 0–100 range", () => {
    const invalidWorkload = {
      ...validWorkload,
      repeatedInputPercentage: 120,
      batchEligiblePercentage: -10,
    };

    const errors = validateWorkload(invalidWorkload);

    expect(errors).toContain(
      "Repeated input percentage must be between 0 and 100."
    );
    expect(errors).toContain(
      "Batch eligible percentage must be between 0 and 100."
    );
  });

  it("rejects an empty workload name", () => {
    const invalidWorkload = {
      ...validWorkload,
      name: "   ",
    };

    expect(validateWorkload(invalidWorkload)).toContain(
      "Workload name is required."
    );
  });
});