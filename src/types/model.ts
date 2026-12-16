
import type { TaskType } from "@/types/workload";

export type ModelQualityTier =
  | "frontier"
  | "mid_tier"
  | "small";

export type ModelAvailability =
  | "production"
  | "preview";

export interface TokenPricing {
  inputPerMillion: number;
  outputPerMillion: number;
}

export interface CachePricing {
  // Cost of reading cached input tokens
  readInputPerMillion?: number;

  // Cost of writing cached input tokens
  writeInputPerMillion?: number;

  // Provider-specific cache write durations
  write5mPerMillion?: number;
  write30mPerMillion?: number;
  write1hPerMillion?: number;
  write12hPerMillion?: number;

  // Storage charges, when applicable
  storagePerMillionTokenHours?: number;

  notes?: string;
}

export interface BatchPricing {
  inputPerMillion?: number;
  outputPerMillion?: number;
  discountPercentage?: number;
  eligible: boolean;
  notes?: string;
}

export type PricingConditionType =
  | "peak"
  | "off_peak"
  | "context_length"
  | "region"
  | "other";

export interface PricingVariant {
  id: string;
  conditionType: PricingConditionType;
  label: string;

  // Optional context-length threshold
  minInputTokens?: number;
  maxInputTokens?: number;

  // Optional region identifier
  region?: string;

  // Prices applicable under this condition
  pricing: TokenPricing;

  notes?: string;
}

export interface ModelPricing {
  currency: "USD";
  unit: "per_1m_tokens";

  // Default published standard pricing
  standard: TokenPricing;

  // Additional conditional pricing
  variants?: PricingVariant[];

  cache?: CachePricing;
  batch?: BatchPricing;
}

export interface AIModel {
  // Internal application identifier
  id: string;

  // Exact model identifier used in the provider API
  apiModelId?: string;

  name: string;
  providerId: string;

  qualityTier: ModelQualityTier;

  taskQuality?: Partial<
    Record<TaskType, ModelQualityTier>
  >;

  pricing: ModelPricing;

  contextWindow?: number;

  pricingSource: string;
  lastVerified: string;

  availability?: ModelAvailability;

  pricingNotes?: string;
}
