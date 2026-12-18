import { z } from "zod";

const TaskTypeSchema = z.enum([
  "chat",
  "classification_extraction",
  "summarisation",
  "code_generation",
  "rag_qa",
  "agentic",
]);

const QualityRequirementSchema = z.enum([
  "must_stay_frontier",
  "good_enough",
  "cheapest_that_works",
]);

const WorkloadFieldSchema = z.enum([
  "name",
  "providerId",
  "modelId",
  "requestsPerMonth",
  "inputTokensPerRequest",
  "outputTokensPerRequest",
  "taskType",
  "qualityRequirement",
  "repeatedInputPercentage",
  "batchEligiblePercentage",
]);

export const ExtractedWorkloadSchema = z.object({
  name: z.string().min(1),
  providerId: z.string(),
  modelId: z.string(),
  requestsPerMonth: z.number().nonnegative(),
  inputTokensPerRequest: z.number().nonnegative(),
  outputTokensPerRequest: z.number().nonnegative(),
  taskType: TaskTypeSchema,
  qualityRequirement: QualityRequirementSchema,
  repeatedInputPercentage: z.number().min(0).max(100),
  batchEligiblePercentage: z.number().min(0).max(100),
  inferredFields: z.array(WorkloadFieldSchema),
}).strict();

export const WorkloadExtractionSchema = z.object({
  workloads: z.array(ExtractedWorkloadSchema).min(1).max(10),
}).strict();

export type ExtractedWorkload = z.infer<
  typeof ExtractedWorkloadSchema
>;

export type WorkloadExtraction = z.infer<
  typeof WorkloadExtractionSchema
>;
