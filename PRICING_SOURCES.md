# Pricing Sources

Last researched: 2026-12-18

All model prices used in TokPulse are denominated in USD.

Unless explicitly stated otherwise, token prices are expressed in USD per 1 million tokens (MTok).

## 1. Official Provider Sources

| Provider | Official pricing source |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq | https://console.groq.com/docs/models |

## 2. Model Catalogue Pricing

The following prices are the standard input/output rates recorded in `src/lib/models/model-catalog.ts`.

All values are USD per 1 million tokens.

### OpenAI

| Model ID | Input | Output |
|---|---:|---:|
| gpt-6.3-astra | $8.00 | $40.00 |
| gpt-6.2-sol | $2.00 | $10.00 |
| gpt-6-luna | $0.10 | $0.50 |

Official pricing also specifies cached input and 30-minute/12-hour cache writes. Eligible Batch API requests receive 50% lower token rates.

The catalogue uses standard short-context rates. Long-context requests can have different pricing.

### Anthropic

| Model ID | Input | Output |
|---|---:|---:|
| claude-fable-5-2 | $8.00 | $40.00 |
| claude-opus-5-5 | $4.00 | $20.00 |
| claude-sonnet-5-5 | $2.00 | $10.00 |
| claude-haiku-5-5 | $0.10 | $0.50 |

Cache pricing differs by model and cache duration:

- Fable: $0.20 cache reads, $10.00 five-minute writes, $16.00 one-hour writes.
- Opus: $0.20 cache reads, $5.00 five-minute writes, $8.00 one-hour writes.
- Sonnet: $0.10 cache reads, $2.50 five-minute writes, $4.00 one-hour writes.
- Haiku: $0.01 cache reads, $0.125 five-minute writes, $0.20 one-hour writes.

Eligible Batch API requests receive a 50% discount on input and output token prices.

Haiku has higher rates for prompts exceeding 100K tokens. Context-length pricing conditions must be considered when estimating costs.

### Google Gemini

| Model ID | Input | Output |
|---|---:|---:|
| gemini-4-carbon | $4.00 | $20.00 |
| gemini-4-neon | $3.00 | $15.00 |
| gemini-4-hydrogen | $1.50 | $7.50 |

These are paid-tier standard rates.

Gemini 4 uses implicit caching. Explicit caching is unsupported.

The catalogue records cached-input rates and 50% lower Batch API rates.

**Scheduled pricing change — January 12, 2027:**

- Cache writes will cost 1.25× the service tier's base input rate.
- Cache reads will cost 0.05× the base input rate.
- The change applies to Gemini 4 models.

These future rates must not be treated as current prices before their effective date.

### Mistral

| Model ID | API model ID | Input | Output |
|---|---|---:|---:|
| mistral-large-4 | mistral-large-4-0 | $0.70 | $2.10 |
| mistral-small-4 | mistral-small-4-0-26-03 | $0.15 | $0.60 |
| ministral-3-3b | ministral-3b-2512 | $0.10 | $0.10 |

The catalogue includes cached-input rates where supported.

No Batch discount is assumed in the catalogue because a discounted rate was not verified for these entries.

Regional inference may introduce additional pricing.

### DeepSeek

| Model ID | API model ID | Input (peak) | Output (peak) |
|---|---|---:|---:|
| deepseek-v4-pro | deepseek-v4-pro | $1.32 | $3.96 |
| deepseek-flash | deepseek-flash | $0.30 | $1.20 |

DeepSeek distinguishes cache-hit and cache-miss input pricing.

Peak and off-peak rates differ:

- Peak hours: 01:00–04:00 and 06:00–10:00 UTC, Monday to Friday, excluding Chinese public holidays.
- Off-peak: All other times.
- Off-peak rates are 50% lower than peak rates.

The catalogue records peak standard prices, cache-hit prices and an off-peak pricing variant.

### Groq

| API model ID | Availability | Input | Output |
|---|---|---:|---:|
| openai/gpt-oss-120b | Production | $0.33 | $0.71 |
| qwen/qwen3.8-27b | Preview | $0.80 | $4.00 |
| openai/gpt-oss-20b | Production | $0.17 | $0.36 |

Groq hosts open-weight models and applies its own inference pricing.

The catalogue includes cached-input prices where supported.

Preview models are subject to change and should not automatically be recommended for production workloads.

## 3. Optimization Pricing Assumptions

### Prompt caching

- Use provider-specific cache-read and cache-write prices.
- Do not assume every model supports explicit caching.
- Account for cache duration and eligibility.
- Do not treat repeated input as guaranteed cache hits.

### Batch processing

- Apply Batch discounts only when the provider and model support them.
- OpenAI, Anthropic and Gemini entries use the documented 50% token-price discount.
- Do not assume a Batch discount for Mistral, DeepSeek or Groq without verified support.

### Meterline committed capacity

The assignment specifies a 20% discount against list pricing for Meterline committed capacity.

This is a project-level simulation assumption, not an independently verified provider discount.

It must be presented separately from official provider pricing.

## 4. Pricing Verification Policy

- Use official provider documentation as the source of truth.
- Record the exact API model ID.
- Record standard input and output prices per million tokens.
- Record applicable cache-read and cache-write prices.
- Record Batch pricing only where supported.
- Record pricing conditions, context-length thresholds and exceptions.
- Keep production and preview availability distinct.
- Record the last verification date for every catalogue entry.
- Never present estimated prices as official prices.
- Recheck pricing before the final submission.

## 5. Catalogue Traceability

The source of truth for application pricing is:

`src/lib/models/model-catalog.ts`

Every model entry should contain:

- Internal model ID
- Provider ID
- Exact API model ID
- Quality tier
- Context window
- Standard pricing
- Applicable cache pricing
- Applicable Batch pricing
- Official pricing source
- Last verification date
- Pricing notes and exceptions

The cost engine must use catalogue pricing rather than hardcoded model prices.

If a price or discount cannot be verified, omit it or explicitly mark it as unverified.

## 6. Pricing Limitations

TokPulse produces estimates, not guaranteed provider invoices.

Actual costs may differ because of:

- Context length and model-specific pricing tiers.
- Cache-hit rates and cache expiration.
- Provider pricing updates.
- Batch eligibility and processing conditions.
- Regional inference and service-tier differences.
- Additional charges for tools, grounding, storage or other services not included in token pricing.