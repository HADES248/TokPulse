export type TaskType =
  | "chat"
  | "classification_extraction"
  | "summarisation"
  | "code_generation"
  | "rag_qa"
  | "agentic";

export type QualityRequirement =
  | "must_stay_frontier"
  | "good_enough"
  | "cheapest_that_works";

export interface Workload {
  id: string;
  name: string;
  providerId: string;
  modelId: string;
  requestsPerMonth: number;
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  repeatedInputPercentage: number;
  batchEligiblePercentage: number;
}

export interface WorkloadFormData {
  workloads: Workload[];
}
