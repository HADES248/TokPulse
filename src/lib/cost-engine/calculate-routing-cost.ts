import type { Workload } from "@/types/workload";
import { estimateModelCost } from "./estimate-model-cost";

export function calculateRoutingOptimizedCost(
  workload: Workload,
  primaryModelId: string,
  secondaryModelId: string,
  primaryPercentage: number
) {
  if (primaryPercentage < 0 || primaryPercentage > 100) {
    throw new Error("Primary percentage must be between 0 and 100.");
  }

  const secondaryPercentage = 100 - primaryPercentage;

  const primaryCost = estimateModelCost(
    workload,
    primaryModelId
  );

  const secondaryCost = estimateModelCost(
    workload,
    secondaryModelId
  );

  const optimizedTotalCost =
    (primaryCost.totalCost * primaryPercentage) / 100 +
    (secondaryCost.totalCost * secondaryPercentage) / 100;

  const currentCost = estimateModelCost(
    workload,
    workload.modelId
  );

  return {
    currentCost: currentCost.totalCost,
    primaryModelId,
    secondaryModelId,
    primaryPercentage,
    secondaryPercentage,
    primaryMonthlyCost:
      (primaryCost.totalCost * primaryPercentage) / 100,
    secondaryMonthlyCost:
      (secondaryCost.totalCost * secondaryPercentage) / 100,
    optimizedTotalCost,
    routingSavings: currentCost.totalCost - optimizedTotalCost,
  };
}