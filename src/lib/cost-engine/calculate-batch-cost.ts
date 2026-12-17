
import type { Workload } from "@/types/workload";
import type { AIModel } from "@/types/model";
import { calculateCurrentWorkloadCost } from "./calculate-current-cost";

export function calculateBatchOptimizedCost(
  workload: Workload,
  model: AIModel
) {
  const currentCost = calculateCurrentWorkloadCost(workload, model);
  const batch = model.pricing.batch;

  if (!batch?.eligible || workload.batchEligiblePercentage <= 0) {
    return {
      ...currentCost,
      batchSavings: 0,
      optimizedTotalCost: currentCost.totalCost,
    };
  }

  const batchShare = workload.batchEligiblePercentage / 100;

  const inputBatchRate =
    batch.inputPerMillion ??
    (batch.discountPercentage !== undefined
      ? model.pricing.standard.inputPerMillion *
        (1 - batch.discountPercentage / 100)
      : model.pricing.standard.inputPerMillion);

  const outputBatchRate =
    batch.outputPerMillion ??
    (batch.discountPercentage !== undefined
      ? model.pricing.standard.outputPerMillion *
        (1 - batch.discountPercentage / 100)
      : model.pricing.standard.outputPerMillion);

  const batchInputCost =
    (currentCost.inputTokensPerMonth / 1_000_000) *
    inputBatchRate *
    batchShare;

  const regularInputCost =
    currentCost.inputCost * (1 - batchShare);

  const batchOutputCost =
    (currentCost.outputTokensPerMonth / 1_000_000) *
    outputBatchRate *
    batchShare;

  const regularOutputCost =
    currentCost.outputCost * (1 - batchShare);

  const optimizedTotalCost =
    batchInputCost +
    regularInputCost +
    batchOutputCost +
    regularOutputCost;

  return {
    ...currentCost,
    batchSavings: currentCost.totalCost - optimizedTotalCost,
    optimizedTotalCost,
  };
}
