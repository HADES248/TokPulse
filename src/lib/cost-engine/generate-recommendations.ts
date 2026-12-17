import type { Workload } from "@/types/workload";
import { getRecommendedModels } from "@/lib/models/model-catalog";
import { estimateModelCost } from "./estimate-model-cost";

export interface ModelRecommendation {
  modelId: string;
  modelName: string;
  providerId: string;
  monthlyCost: number;
  monthlySavings: number;
  savingsPercentage: number;
  isCurrentModel: boolean;
}

export function generateRecommendations(
  workload: Workload
): ModelRecommendation[] {
  const currentCost = estimateModelCost(workload, workload.modelId);

  const eligibleModels = getRecommendedModels(workload);

  return eligibleModels
    .map((model) => {
      const estimatedCost = estimateModelCost(workload, model.id);

      const monthlySavings =
        currentCost.totalCost - estimatedCost.totalCost;

      const savingsPercentage =
        currentCost.totalCost > 0
          ? (monthlySavings / currentCost.totalCost) * 100
          : 0;

      return {
        modelId: model.id,
        modelName: model.name,
        providerId: model.providerId,
        monthlyCost: estimatedCost.totalCost,
        monthlySavings,
        savingsPercentage,
        isCurrentModel: model.id === workload.modelId,
      };
    })
    .sort((a, b) => a.monthlyCost - b.monthlyCost);
}