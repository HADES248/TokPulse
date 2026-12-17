# Test Strategy and Results

## Overview

TokPulse uses **Vitest** for automated unit testing of its deterministic cost engine, model catalogue, workload validation, and optimization calculations.

The goal is to verify that cost estimates are mathematically consistent, optimization savings are calculated correctly, invalid inputs are rejected, and savings are not double-counted.

## Running Tests

Run the complete test suite:

```bash
npm test
```

Run a specific test file:

```bash
npx vitest run src/lib/cost-engine/calculate-optimized-cost.test.ts
```

Run linting:

```bash
npm run lint
```

Run TypeScript checks:

```bash
npx tsc --noEmit
```

## Automated Test Coverage

| Test file | Coverage |
|---|---|
| `calculate-current-cost.test.ts` | Standard input and output cost calculations |
| `calculate-current-cost-spend.test.ts` | Aggregation of monthly workload spend |
| `validate-workload.test.ts` | Workload field and percentage validation |
| `model-catalog.test.ts` | Model lookup and quality-based recommendations |
| `estimate-cost-model.test.ts` | Cost estimation across different models |
| `generate-recommendations.test.ts` | Model recommendations and estimated savings |
| `calculate-batch-cost.test.ts` | Batch pricing and batch savings |
| `calculate-caching-cost.test.ts` | Cache hits, cache writes, and cache pricing |
| `calculate-capacity-cost.test.ts` | Committed capacity discount calculations |
| `calculate-routing-cost.test.ts` | Weighted cost calculations across two models |
| `calculate-optimized-cost.test.ts` | Combined optimizations, routing integration, routing quality validation, overlap handling, and edge cases |

## Important Scenarios Tested

- Standard pricing is used for baseline spend.
- Multiple workloads are aggregated correctly.
- Invalid workload values and caching percentages are rejected.
- Models are filtered according to workload quality requirements.
- Batch and caching optimizations reduce eligible costs.
- Cache write costs are included when applicable.
- Models without cache pricing do not receive cache savings.
- Routing percentages are validated and weighted costs are calculated.
- Caching takes priority over batch discounts for overlapping input tokens.
- Batch savings can still apply to eligible output tokens.
- Committed capacity savings are applied after other optimization savings.
- Optimized cost does not become negative.

## Latest Verification Results

**Date:** December 17, 2026

| Check | Result |
|---|---|
| Test files | 11 passed |
| Automated tests | 50 passed |
| Failed tests | 0 |
| ESLint | Passed |
| TypeScript (`tsc --noEmit`) | Passed |

## Known Testing Gaps

- Natural-language LLM intake and structured-output validation tests are not yet implemented.
- Integration tests for backend services and persistence are pending.
- End-to-end UI tests are pending.

These will be addressed as the corresponding features are implemented.

## Notes

The cost engine uses deterministic calculations. LLM calls are not involved in calculating spend or optimization savings.

Pricing accuracy depends on keeping the model catalogue aligned with official provider pricing sources. Assumptions about caching, batch eligibility, and committed capacity should remain documented and transparent.