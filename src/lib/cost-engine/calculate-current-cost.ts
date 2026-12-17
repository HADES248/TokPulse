
import type { Workload } from "@/types/workload";
import type { AIModel } from "@/types/model";

export interface WorkloadCostBreakdown {
  workloadId: string;
  modelId: string;
  requestsPerMonth: number;
  inputTokensPerMonth: number;
  outputTokensPerMonth: number;
  cachedInputTokensPerMonth: number;
  normalInputCost: number;
  cachedInputCost: number;
  cacheWriteCost: number;
  inputCost: number;
  outputCost: number;
  totalCost: number;
}

export function calculateCurrentWorkloadCost(
  workload: Workload,
  model: AIModel
): WorkloadCostBreakdown {
  if (workload.providerId !== model.providerId) {
    throw new Error(
      "The selected model does not belong to the workload provider."
    );
  }

  const inputTokensPerMonth =
    workload.requestsPerMonth * workload.inputTokensPerRequest;

  const outputTokensPerMonth =
    workload.requestsPerMonth * workload.outputTokensPerRequest;

  // Current spend assumes standard pricing without optimization.
  const normalInputCost =
    (inputTokensPerMonth / 1_000_000) *
    model.pricing.standard.inputPerMillion;

  const cachedInputTokensPerMonth = 0;
  const cachedInputCost = 0;
  const cacheWriteCost = 0;

  const inputCost = normalInputCost;

  const outputCost =
    (outputTokensPerMonth / 1_000_000) *
    model.pricing.standard.outputPerMillion;

  const totalCost = inputCost + outputCost;

  return {
    workloadId: workload.id,
    modelId: model.id,
    requestsPerMonth: workload.requestsPerMonth,
    inputTokensPerMonth,
    outputTokensPerMonth,
    cachedInputTokensPerMonth,
    normalInputCost,
    cachedInputCost,
    cacheWriteCost,
    inputCost,
    outputCost,
    totalCost,
  };
}
