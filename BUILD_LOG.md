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