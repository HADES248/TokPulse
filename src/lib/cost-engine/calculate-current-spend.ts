
import type { Workload } from "@/types/workload";
import { getModelById } from "@/lib/models/model-catalog";
import { calculateCurrentWorkloadCost } from "./calculate-current-cost";

export interface CurrentSpendSummary {
  workloads: ReturnType<typeof calculateCurrentWorkloadCost>[];
  totalInputCost: number;
  totalOutputCost: number;
  totalMonthlyCost: number;
}

export function calculateCurrentMonthlySpend(
  workloads: Workload[]
): CurrentSpendSummary {
  const breakdowns = workloads.map((workload) => {
    const model = getModelById(workload.modelId);

    if (!model) {
      throw new Error(
        `Model not found: ${workload.modelId}`
      );
    }

    return calculateCurrentWorkloadCost(workload, model);
  });

  const totalInputCost = breakdowns.reduce(
    (total, item) => total + item.inputCost,
    0
  );

  const totalOutputCost = breakdowns.reduce(
    (total, item) => total + item.outputCost,
    0
  );

  return {
    workloads: breakdowns,
    totalInputCost,
    totalOutputCost,
    totalMonthlyCost: totalInputCost + totalOutputCost,
  };
}
