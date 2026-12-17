import type { Workload } from "@/types/workload";
import type { AIModel } from "@/types/model";

const verifiedDate = "2026-12-16";

export const modelCatalog: AIModel[] = [
  // =====================================================
  // OPENAI
  // =====================================================
  {
    id: "gpt-6.3-astra",
    apiModelId: "gpt-6.3-astra",
    name: "GPT-6.3 Astra",
    providerId: "openai",
    qualityTier: "frontier",
    contextWindow: 1_050_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 8, outputPerMillion: 40 },
      cache: {
        readInputPerMillion: 0.4,
        write30mPerMillion: 10,
        write12hPerMillion: 20,
      },
      batch: {
        inputPerMillion: 4,
        outputPerMillion: 20,
        discountPercentage: 50,
        eligible: true,
      },
    },
    pricingSource: "https://developers.openai.com/api/docs/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Standard short-context rates. Batch is 50% off. Long-context pricing may differ.",
  },
  {
    id: "gpt-6.2-sol",
    apiModelId: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    providerId: "openai",
    qualityTier: "mid_tier",
    contextWindow: 1_050_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 2, outputPerMillion: 10 },
      cache: {
        readInputPerMillion: 0.1,
        write30mPerMillion: 2.5,
        write12hPerMillion: 5,
      },
      batch: {
        inputPerMillion: 1,
        outputPerMillion: 5,
        discountPercentage: 50,
        eligible: true,
      },
    },
    pricingSource: "https://developers.openai.com/api/docs/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Standard short-context rates. Batch is 50% off. Long-context pricing may differ.",
  },
  {
    id: "gpt-6-luna",
    apiModelId: "gpt-6-luna",
    name: "GPT-6 Luna",
    providerId: "openai",
    qualityTier: "small",
    contextWindow: 1_050_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 0.1, outputPerMillion: 0.5 },
      cache: {
        readInputPerMillion: 0.01,
        write30mPerMillion: 0.125,
        write12hPerMillion: 0.25,
      },
      batch: {
        inputPerMillion: 0.05,
        outputPerMillion: 0.25,
        discountPercentage: 50,
        eligible: true,
      },
    },
    pricingSource: "https://developers.openai.com/api/docs/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Standard short-context rates. Batch is 50% off. Long-context pricing may differ.",
  },

  // =====================================================
  // ANTHROPIC
  // =====================================================
  {
    id: "claude-fable-5-2",
    apiModelId: "claude-fable-5-2",
    name: "Claude Fable 5.2",
    providerId: "anthropic",
    qualityTier: "frontier",
    contextWindow: 1_000_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 8, outputPerMillion: 40 },
      cache: {
        readInputPerMillion: 0.2,
        write5mPerMillion: 10,
        write1hPerMillion: 16,
      },
      batch: {
        inputPerMillion: 4,
        outputPerMillion: 20,
        discountPercentage: 50,
        eligible: true,
      },
    },
    pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Cache read is $0.20/MTok. Cache writes: 5-minute $10/MTok; 1-hour $16/MTok.",
  },
  {
    id: "claude-opus-5-5",
    apiModelId: "claude-opus-5-5",
    name: "Claude Opus 5.5",
    providerId: "anthropic",
    qualityTier: "frontier",
    contextWindow: 1_000_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 4, outputPerMillion: 20 },
      cache: {
        readInputPerMillion: 0.2,
        write5mPerMillion: 5,
        write1hPerMillion: 8,
      },
      batch: {
        inputPerMillion: 2,
        outputPerMillion: 10,
        discountPercentage: 50,
        eligible: true,
      },
    },
    pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Cache read is $0.20/MTok. Cache writes: 5-minute $5/MTok; 1-hour $8/MTok.",
  },
  {
    id: "claude-sonnet-5-5",
    apiModelId: "claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    providerId: "anthropic",
    qualityTier: "mid_tier",
    contextWindow: 1_000_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 2, outputPerMillion: 10 },
      cache: {
        readInputPerMillion: 0.1,
        write5mPerMillion: 2.5,
        write1hPerMillion: 4,
      },
      batch: {
        inputPerMillion: 1,
        outputPerMillion: 5,
        discountPercentage: 50,
        eligible: true,
      },
    },
    pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Cache read is $0.10/MTok. Cache writes: 5-minute $2.50/MTok; 1-hour $4/MTok.",
  },
  {
    id: "claude-haiku-5-5",
    apiModelId: "claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    providerId: "anthropic",
    qualityTier: "small",
    contextWindow: 1_000_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 0.1, outputPerMillion: 0.5 },
      cache: {
        readInputPerMillion: 0.01,
        write5mPerMillion: 0.125,
        write1hPerMillion: 0.2,
      },
      batch: {
        inputPerMillion: 0.05,
        outputPerMillion: 0.25,
        discountPercentage: 50,
        eligible: true,
      },
    },
    pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Base rates apply to prompts up to 100K tokens. Above 100K, input is $0.50/MTok and output is $2.50/MTok; cache and batch rates also increase.",
  },

  // =====================================================
  // GOOGLE GEMINI
  // =====================================================
  {
    id: "gemini-4-carbon",
    apiModelId: "gemini-4-carbon",
    name: "Gemini 4 Carbon",
    providerId: "gemini",
    qualityTier: "frontier",
    contextWindow: 1_000_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 4, outputPerMillion: 20 },
      cache: { readInputPerMillion: 0.2 },
      batch: {
        inputPerMillion: 2,
        outputPerMillion: 10,
        discountPercentage: 50,
        eligible: true,
      },
    },
    pricingSource: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Paid tier. Implicit caching only; explicit caching is not supported. Cache write is not listed for this model.",
  },
  {
    id: "gemini-4-neon",
    apiModelId: "gemini-4-neon",
    name: "Gemini 4 Neon",
    providerId: "gemini",
    qualityTier: "mid_tier",
    contextWindow: 1_000_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 3, outputPerMillion: 15 },
      cache: { readInputPerMillion: 0.15 },
      batch: {
        inputPerMillion: 1.5,
        outputPerMillion: 7.5,
        discountPercentage: 50,
        eligible: true,
      },
    },
    pricingSource: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Paid tier. Implicit caching only; explicit caching is not supported. Cache write pricing is scheduled to change January 12, 2027.",
  },
  {
    id: "gemini-4-hydrogen",
    apiModelId: "gemini-4-hydrogen",
    name: "Gemini 4 Hydrogen",
    providerId: "gemini",
    qualityTier: "small",
    contextWindow: 1_000_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 1.5, outputPerMillion: 7.5 },
      cache: { readInputPerMillion: 0.075 },
      batch: {
        inputPerMillion: 0.75,
        outputPerMillion: 3.75,
        discountPercentage: 50,
        eligible: true,
      },
    },
    pricingSource: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Paid tier. Implicit caching only; explicit caching is not supported. Cache write pricing is scheduled to change January 12, 2027.",
  },

  // =====================================================
  // MISTRAL
  // =====================================================
  {
    id: "mistral-large-4",
    apiModelId: "mistral-large-4-0",
    name: "Mistral Large 4",
    providerId: "mistral",
    qualityTier: "frontier",
    contextWindow: 1_000_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 0.7, outputPerMillion: 2.1 },
      cache: { readInputPerMillion: 0.07 },
    },
    pricingSource: "https://docs.mistral.ai/inference/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Cached input rate is $0.07/MTok. No batch discount is included because a discounted batch rate was not verified.",
  },
  {
    id: "mistral-small-4",
    apiModelId: "mistral-small-4-0-26-03",
    name: "Mistral Small 4",
    providerId: "mistral",
    qualityTier: "mid_tier",
    contextWindow: 256_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 0.15, outputPerMillion: 0.6 },
      cache: { readInputPerMillion: 0.015 },
    },
    pricingSource: "https://docs.mistral.ai/inference/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Cached input rate is $0.015/MTok. No batch discount is included because a discounted batch rate was not verified.",
  },
  {
    id: "ministral-3-3b",
    apiModelId: "ministral-3b-2512",
    name: "Ministral 3 3B",
    providerId: "mistral",
    qualityTier: "small",
    contextWindow: 256_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 0.1, outputPerMillion: 0.1 },
      cache: { readInputPerMillion: 0.01 },
    },
    pricingSource: "https://docs.mistral.ai/inference/pricing",
    lastVerified: verifiedDate,
    pricingNotes: "Cached input rate is $0.01/MTok. No batch discount is included because a discounted batch rate was not verified.",
  },

  // =====================================================
  // DEEPSEEK
  // =====================================================
  {
    id: "deepseek-v4-pro",
    apiModelId: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    providerId: "deepseek",
    qualityTier: "frontier",
    contextWindow: 1_000_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 1.32, outputPerMillion: 3.96 },
      cache: { readInputPerMillion: 0.044 },
      variants: [
        {
          id: "off_peak",
          conditionType: "off_peak",
          label: "Off-peak (all other times)",
          pricing: { inputPerMillion: 0.66, outputPerMillion: 1.98 },
          notes: "Off-peak cache-hit input is $0.022/MTok.",
        },
      ],
    },
    pricingSource: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: verifiedDate,
    pricingNotes: "Standard rates shown are peak rates. Off-peak rates are 50% lower. Peak: 01:00–04:00 and 06:00–10:00 UTC, Monday–Friday, excluding Chinese public holidays. API model ID: deepseek-v4-pro.",
  },
  {
    id: "deepseek-flash",
    apiModelId: "deepseek-flash",
    name: "DeepSeek V4.1 Flash",
    providerId: "deepseek",
    qualityTier: "small",
    contextWindow: 1_000_000,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 0.3, outputPerMillion: 1.2 },
      cache: { readInputPerMillion: 0.006 },
      variants: [
        {
          id: "off_peak",
          conditionType: "off_peak",
          label: "Off-peak (all other times)",
          pricing: { inputPerMillion: 0.15, outputPerMillion: 0.6 },
          notes: "Off-peak cache-hit input is $0.003/MTok.",
        },
      ],
    },
    pricingSource: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: verifiedDate,
    pricingNotes: "Standard rates shown are peak rates. Off-peak rates are 50% lower. Peak: 01:00–04:00 and 06:00–10:00 UTC, Monday–Friday, excluding Chinese public holidays. API model ID: deepseek-flash.",
  },

  // =====================================================
  // GROQ - HOSTED OPEN-WEIGHT MODELS
  // =====================================================
  {
    id: "openai/gpt-oss-120b",
    apiModelId: "openai/gpt-oss-120b",
    name: "GPT OSS 120B",
    providerId: "groq",
    qualityTier: "frontier",
    availability: "production",
    contextWindow: 131_072,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 0.33, outputPerMillion: 0.71 },
      cache: { readInputPerMillion: 0.17 },
    },
    pricingSource: "https://console.groq.com/docs/model/openai/gpt-oss-120b",
    lastVerified: verifiedDate,
    pricingNotes: "Hosted open-weight model. Cached input is $0.17/MTok.",
  },
  {
    id: "qwen/qwen3.8-27b",
    apiModelId: "qwen/qwen3.8-27b",
    name: "Qwen 3.8 27B",
    providerId: "groq",
    qualityTier: "mid_tier",
    availability: "preview",
    contextWindow: 131_072,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 0.8, outputPerMillion: 4 },
    },
    pricingSource: "https://console.groq.com/docs/model/qwen/qwen3.8-27b",
    lastVerified: verifiedDate,
    pricingNotes: "Preview model. Not recommended as a production default. No cached-input price is listed.",
  },
  {
    id: "openai/gpt-oss-20b",
    apiModelId: "openai/gpt-oss-20b",
    name: "GPT OSS 20B",
    providerId: "groq",
    qualityTier: "small",
    availability: "production",
    contextWindow: 131_072,
    pricing: {
      currency: "USD",
      unit: "per_1m_tokens",
      standard: { inputPerMillion: 0.17, outputPerMillion: 0.36 },
      cache: { readInputPerMillion: 0.09 },
    },
    pricingSource: "https://console.groq.com/docs/model/openai/gpt-oss-20b",
    lastVerified: verifiedDate,
    pricingNotes: "Hosted open-weight model. Cached input is $0.09/MTok.",
  },
];

export function getModelsByProvider(providerId: string) {
  return modelCatalog.filter(
    (model) => model.providerId === providerId
  );
}

export function getModelById(modelId: string) {
  return modelCatalog.find(
    (model) => model.id === modelId
  );
}

export function getRecommendedModels(workload: Workload) {
  const qualityOrder = {
    small: 1,
    mid_tier: 2,
    frontier: 3,
  } as const;

  const requiredTier =
    workload.qualityRequirement === "must_stay_frontier"
      ? "frontier"
      : workload.qualityRequirement === "good_enough"
        ? "mid_tier"
        : "small";

  return modelCatalog
    .filter((model) => {
      const modelTier =
        model.taskQuality?.[workload.taskType] ?? model.qualityTier;

      return qualityOrder[modelTier] >= qualityOrder[requiredTier];
    })
    .sort(
      (a, b) =>
        qualityOrder[
          a.taskQuality?.[workload.taskType] ?? a.qualityTier
        ] -
        qualityOrder[
          b.taskQuality?.[workload.taskType] ?? b.qualityTier
        ]
    );
}
