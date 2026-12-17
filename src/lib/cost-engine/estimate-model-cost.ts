import type { Workload } from "@/types/workload";
import { getModelById } from "@/lib/models/model-catalog";
import { calculateCurrentWorkloadCost } from "./calculate-current-cost";

export function estimateModelCost(
  workload: Workload,
  modelId: string
) {
  const model = getModelById(modelId);

  if (!model) {
    throw new Error(`Model not found: ${modelId}`);
  }

  const updatedWorkload: Workload = {
    ...workload,
    providerId: model.providerId,
    modelId: model.id,
  };

  return calculateCurrentWorkloadCost(updatedWorkload, model);
}