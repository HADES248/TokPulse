
# Pricing Sources

Last researched: 2026-12-16

All model prices used in this project are denominated in USD.

The pricing unit for token-based models is USD per 1 million tokens unless explicitly stated otherwise.

## 1. OpenAI

Official source:
https://developers.openai.com/api/docs/pricing

Pricing information to track:
- Standard input and output
- Cached input
- Cache write prices and durations
- Batch pricing
- Context-length and processing-tier conditions

## 2. Anthropic

Official source:
https://platform.claude.com/docs/en/about-claude/pricing

Pricing information to track:
- Standard input and output
- 5-minute cache writes
- 1-hour cache writes
- Cache reads
- Batch pricing
- Context-length conditions

## 3. Google Gemini

Official source:
https://ai.google.dev/gemini-api/docs/pricing

Pricing information to track:
- Standard input and output
- Context caching
- Cache storage charges
- Batch pricing
- Free-tier versus paid-tier differences

Important pricing notes:
- Gemini 4 uses implicit caching only; explicit caching is unsupported.
- A scheduled pricing change on January 12, 2027 introduces cache writes at 1.25x base input pricing and a 95% cache-read discount.

## 4. Mistral

Official source:
https://docs.mistral.ai/inference/pricing

Pricing information to track:
- Standard input and output
- Cached input, where available
- Batch pricing
- Regional inference pricing

## 5. DeepSeek

Official source:
https://api-docs.deepseek.com/quick_start/pricing/

Pricing information to track:
- Cache-hit input
- Cache-miss input
- Output
- Peak and off-peak pricing
- Model version and API model ID

## 6. Groq

Official source:
https://console.groq.com/docs/models

Pricing information to track:
- Hosted model IDs
- Input and output pricing
- Context windows
- Production versus preview model availability

## Pricing Verification Policy

- Use official provider documentation as the source of truth.
- Record the exact model ID used by the API.
- Record prices per 1 million tokens.
- Never assume unsupported cache or batch discounts.
- Record pricing conditions and exceptions.
- Recheck prices before submission.
- Keep model quality assessments separate from price data.
- Do not apply a discount unless the model and workload are eligible.
- Record the date on which each price was last verified.

## Catalogue Traceability

The model catalogue in `src/lib/models/model-catalog.ts` contains the prices used by the cost engine.

Each model entry should include:
- Provider and API model ID
- Standard input and output prices
- Applicable cache pricing
- Applicable batch pricing
- Pricing conditions and exceptions
- Official pricing source
- Last verification date

The catalogue must not contain estimated or invented prices presented as official prices.

If a price or discount cannot be verified, it should be omitted or clearly marked as unverified rather than silently assumed.
