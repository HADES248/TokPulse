import type { Workload } from "@/types/workload";

export function validateWorkload(workload: Workload): string[] {
  const errors: string[] = [];

  if (!workload.name.trim()) {
    errors.push("Workload name is required.");
  }

  if (workload.requestsPerMonth < 0) {
    errors.push("Monthly requests cannot be negative.");
  }

  if (workload.inputTokensPerRequest < 0) {
    errors.push("Input tokens cannot be negative.");
  }

  if (workload.outputTokensPerRequest < 0) {
    errors.push("Output tokens cannot be negative.");
  }

  if (
    workload.repeatedInputPercentage < 0 ||
    workload.repeatedInputPercentage > 100
  ) {
    errors.push("Repeated input percentage must be between 0 and 100.");
  }

  if (
    workload.batchEligiblePercentage < 0 ||
    workload.batchEligiblePercentage > 100
  ) {
    errors.push("Batch eligible percentage must be between 0 and 100.");
  }

  return errors;
}