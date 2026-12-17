
import type { Workload } from "@/types/workload";
import { getModelById, getRecommendedModels } from "@/lib/models/model-catalog";
import { calculateCurrentWorkloadCost } from "./calculate-current-cost";
import { calculateCachingOptimizedCost } from "./calculate-caching-cost";

export interface OptimizationOptions {
  useRouting: boolean;
  primaryModelId?: string;
  secondaryModelId?: string;
  primaryPercentage?: number;
  useCaching: boolean;
  cacheHitRate?: number;
  cacheWriteRate?: number;
  cacheWriteDuration?: "5m" | "30m" | "1h" | "12h";
  useBatch: boolean;
  useCapacity: boolean;
}

function calculateSingleModelOptimization(
  workload: Workload,
  options: OptimizationOptions
) {
  const model = getModelById(workload.modelId);

  if (!model) {
    throw new Error(`Model not found: ${workload.modelId}`);
  }

  const baseline = calculateCurrentWorkloadCost(workload, model);

  const caching = options.useCaching
    ? calculateCachingOptimizedCost(workload, model, {
      cacheHitRate: options.cacheHitRate ?? 0,
      cacheWriteRate: options.cacheWriteRate ?? 0,
      writeDuration: options.cacheWriteDuration ?? "5m",
    })
    : null;

  const cachingSavings = caching?.cacheSavings ?? 0;

  const cachedInputShare =
    baseline.inputTokensPerMonth > 0
      ? (caching?.cachedTokens ?? 0) /
      baseline.inputTokensPerMonth
      : 0;

  let batchSavings = 0;
  const batch = model.pricing.batch;

  if (options.useBatch && batch?.eligible) {
    const batchShare = workload.batchEligiblePercentage / 100;

    const batchInputRate =
      batch.inputPerMillion ??
      (batch.discountPercentage !== undefined
        ? model.pricing.standard.inputPerMillion *
        (1 - batch.discountPercentage / 100)
        : model.pricing.standard.inputPerMillion);

    const batchOutputRate =
      batch.outputPerMillion ??
      (batch.discountPercentage !== undefined
        ? model.pricing.standard.outputPerMillion *
        (1 - batch.discountPercentage / 100)
        : model.pricing.standard.outputPerMillion);

    const remainingInputBatchShare =
      batchShare * (1 - cachedInputShare);

    const inputBatchSavings =
      (baseline.inputTokensPerMonth / 1_000_000) *
      (model.pricing.standard.inputPerMillion - batchInputRate) *
      remainingInputBatchShare;

    const outputBatchSavings =
      (baseline.outputTokensPerMonth / 1_000_000) *
      (model.pricing.standard.outputPerMillion - batchOutputRate) *
      batchShare;

    batchSavings = inputBatchSavings + outputBatchSavings;
  }

  const optimizedCost =
    baseline.totalCost - cachingSavings - batchSavings;

  return {
    currentMonthlyCost: baseline.totalCost,
    cachingSavings,
    batchSavings,
    optimizedMonthlyCost: Math.max(0, optimizedCost),
  };
}

export function calculateOptimizedCost(
  workload: Workload,
  options: OptimizationOptions
) {
  const originalModel = getModelById(workload.modelId);

  if (!originalModel) {
    throw new Error(`Model not found: ${workload.modelId}`);
  }

  const currentMonthlyCost =
    calculateCurrentWorkloadCost(workload, originalModel).totalCost;
  let primaryResult;
  let secondaryResult;

  if (options.useRouting) {
    if (
      !options.primaryModelId ||
      !options.secondaryModelId ||
      options.primaryPercentage === undefined
    ) {
      throw new Error("Routing requires two models and a traffic percentage.");
    }

    if (
      options.primaryPercentage < 0 ||
      options.primaryPercentage > 100
    ) {
      throw new Error("Primary percentage must be between 0 and 100.");
    }

    const eligibleModels = getRecommendedModels(workload);

    const primaryModel = getModelById(options.primaryModelId);
    const secondaryModel = getModelById(options.secondaryModelId);

    if (!primaryModel || !secondaryModel) {
      throw new Error("One or more routing models were not found.");
    }

    if (
      !eligibleModels.some((model) => model.id === primaryModel.id) ||
      !eligibleModels.some((model) => model.id === secondaryModel.id)
    ) {
      throw new Error(
        "Routing models must meet the workload's quality requirement."
      );
    }

    const primaryPercentage = options.primaryPercentage;
    const secondaryPercentage = 100 - primaryPercentage;

    const primaryWorkload: Workload = {
      ...workload,
      providerId: primaryModel.providerId,
      modelId: primaryModel.id,
      requestsPerMonth:
        workload.requestsPerMonth * (primaryPercentage / 100),
    };

    const secondaryWorkload: Workload = {
      ...workload,
      providerId: secondaryModel.providerId,
      modelId: secondaryModel.id,
      requestsPerMonth:
        workload.requestsPerMonth * (secondaryPercentage / 100),
    };

    primaryResult = calculateSingleModelOptimization(
      primaryWorkload,
      options
    );

    secondaryResult = calculateSingleModelOptimization(
      secondaryWorkload,
      options
    );
  } else {
    primaryResult = calculateSingleModelOptimization(workload, options);
  }

  const routedBaselineCost =
    (primaryResult?.currentMonthlyCost ?? 0) +
    (secondaryResult?.currentMonthlyCost ?? 0);

  const routingSavings = currentMonthlyCost - routedBaselineCost;

  const cachingSavings =
    (primaryResult?.cachingSavings ?? 0) +
    (secondaryResult?.cachingSavings ?? 0);

  const batchSavings =
    (primaryResult?.batchSavings ?? 0) +
    (secondaryResult?.batchSavings ?? 0);

  const beforeCapacity =
    routedBaselineCost - cachingSavings - batchSavings;

  const capacitySavings = options.useCapacity
    ? beforeCapacity * 0.2
    : 0;

  const optimizedMonthlyCost = Math.max(
    0,
    beforeCapacity - capacitySavings
  );

  return {
    currentMonthlyCost,
    cachingSavings,
    batchSavings,
    routingSavings,
    capacitySavings,
    totalSavings: currentMonthlyCost - optimizedMonthlyCost,
    savingsPercentage:
      currentMonthlyCost > 0
        ? ((currentMonthlyCost - optimizedMonthlyCost) /
          currentMonthlyCost) *
        100
        : 0,
    optimizedMonthlyCost,
    routing: options.useRouting
      ? {
        primaryModelId: options.primaryModelId,
        secondaryModelId: options.secondaryModelId,
        primaryPercentage: options.primaryPercentage,
        secondaryPercentage: 100 - (options.primaryPercentage ?? 0),
      }
      : null,
  };
}
