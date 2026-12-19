import type { Workload } from "@/types/workload";
import type { ExtractedWorkload } from "./workload-schema";

export function convertExtractedWorkloads(
  extractedWorkloads: ExtractedWorkload[]
): Workload[] {
  return extractedWorkloads.map((workload) => ({
    id: crypto.randomUUID(),
    name: workload.name,
    providerId: workload.providerId,
    modelId: workload.modelId,
    requestsPerMonth: workload.requestsPerMonth,
    inputTokensPerRequest: workload.inputTokensPerRequest,
    outputTokensPerRequest: workload.outputTokensPerRequest,
    taskType: workload.taskType,
    qualityRequirement: workload.qualityRequirement,
    repeatedInputPercentage: workload.repeatedInputPercentage,
    batchEligiblePercentage: workload.batchEligiblePercentage,
  }));
}