import type { Workload } from "@/types/workload";
import { getModelById } from "@/lib/models/model-catalog";
import { calculateCurrentWorkloadCost } from "./calculate-current-cost";

const CAPACITY_DISCOUNT = 0.2;

export function calculateCapacityOptimizedCost(workload: Workload) {
  const model = getModelById(workload.modelId);

  if (!model) {
    throw new Error(`Model not found: ${workload.modelId}`);
  }

  const currentCost = calculateCurrentWorkloadCost(workload, model);

  const capacitySavings =
    currentCost.totalCost * CAPACITY_DISCOUNT;

  const optimizedTotalCost =
    currentCost.totalCost - capacitySavings;

  return {
    ...currentCost,
    capacityDiscountPercentage: CAPACITY_DISCOUNT * 100,
    capacitySavings,
    optimizedTotalCost,
  };
}