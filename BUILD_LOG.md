## Day 1 — 2026-12-15

**Hours worked:** 2

**Shipped today:** Initialized the Next.js
TypeScript application and created the GitHub
repository.

**Learned:** Understood the purpose of an
LLM cost optimizer and its main workflow.

**Stuck on:** None

**Tomorrow:** Research model pricing and
quality tiers, then build workload input.


## Day 2 — 2026-12-16

**Hours worked:** 4

**Shipped today:**
- Defined TypeScript interfaces for workloads, models, pricing, and model quality tiers.
- Created an initial model catalogue covering six providers: OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Groq.
- Created `PRICING_SOURCES.md` to document official provider pricing references and verification rules.
- Created `MODEL_TIERS.md` to document model quality classifications and their supporting references.
- Built the workload input form with support for multiple workload entries.
- Implemented workload form persistence using localStorage.
- Added functionality to add, edit, and remove workloads.
- Verified the implementation using ESLint, TypeScript checks, and manual testing.

**Learned:**
- Understood how model pricing differs across providers.
- Learned how input tokens, output tokens, prompt caching, and batch processing affect API costs.
- Understood why model quality must be evaluated against individual task requirements rather than relying only on overall model rankings.
- Learned how to structure workload and pricing data using TypeScript interfaces.

**Stuck on:**
- Verifying the exact pricing of different models across multiple providers was challenging.
- Providers use different pricing structures, including cache reads, cache writes, batch discounts, peak/off-peak rates, and context-length conditions.
- Some pricing details are not presented consistently across provider documentation, making it important to verify each price against its official source.
- Distinguishing production models from preview models and confirming their exact API model IDs also required additional research.

**Tomorrow:**
- Review and finalize model quality tiers and pricing references.
- Begin implementing the deterministic cost calculation engine.
- Start calculating current workload spending and comparing alternative models.


## Day 3 — 2026-12-17

**Hours worked:** 3

**Shipped today:**
- Implemented deterministic current monthly cost calculations and workload spend aggregation.
- Added workload validation and quality-based model recommendations.
- Implemented model cost estimation and per-workload recommendations.
- Added caching, batch pricing, committed capacity, and routing cost calculators.
- Built a combined optimization calculator with caching priority to prevent double-counting overlapping input-token savings.
- Added automated unit tests for cost calculations and optimization scenarios.
- Verified the project with 46 passing tests, ESLint, and TypeScript checks.

**Learned:**
- How provider-specific pricing affects LLM cost calculations.
- How caching, batch processing, and committed capacity can interact.
- Why optimization savings must be calculated without double-counting.

**Stuck on:**
- Handling the overlap between caching and batch eligibility requires an explicit estimation assumption because their percentages use different denominators.

**Tomorrow:**
- Continue integrating optimization logic, review pricing assumptions, and begin connecting the cost engine to the application results.


### Day 4 — 2026-12-18

**Time spent:** 3 hours

**Completed:**
- Integrated Gemini API for natural-language workload extraction.
- Created Zod schema for structured workload validation.
- Built server-side extraction API with model catalogue-aware provider/model matching.
- Added prompt documentation in `PROMPTS.md`.
- Added six schema validation tests.
- Built natural-language-first workload input UI.
- Added editable extracted workload cards and inferred-field indicators.
- Implemented localStorage persistence and fixed hydration issues.
- Verified the complete test suite: **56 tests passed across 12 test files**.
- ESLint and TypeScript checks passed.

**What I learned:**
- Structured AI extraction using prompts and Zod.
- Provider/model normalization against a catalogue.
- Handling inferred versus explicitly provided fields.
- React hydration and localStorage persistence.

**Challenges faced:**
- Resolving localStorage persistence and hydration mismatch.
- Understanding how to distinguish inferred fields from explicitly provided values.

**Plan for Day 5:**
- Connect extracted workloads to the deterministic cost engine.
- Build the cost optimization results dashboard.
- Display current spend, optimized spend, and potential savings.

## Day 5 — 2026-12-20

**Hours worked:** 2

**Shipped today:**
- Connected extracted workloads to the deterministic cost optimization engine.
- Implemented per-workload current cost, optimized cost, and monthly savings results.
- Added editable workload fields and workload removal.
- Fixed numeric input editing so existing zero values can be replaced easily.
- Ensured optimization results are cleared when workloads are modified or removed.
- Refactored the page layout by moving static presentation into `page.tsx` and keeping interactive functionality in `workload-form.tsx`.
- Verified TypeScript, automated tests, and ESLint successfully.

**Learned:**
- How to connect AI-extracted workload data to deterministic cost calculations.
- Why previous optimization results must be invalidated when their underlying inputs change.
- How to separate Server Components from interactive Client Components in Next.js.

**Stuck on:** Nothing currently.

**Tomorrow:**
- Make optimization assumptions transparent in the results dashboard.
- Continue polishing the optimization results experience.
- Complete remaining Day 5 requirements and verification.