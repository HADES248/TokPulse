
# Model Quality Tiers

Last updated: 2026-12-16

## 1. Purpose

This document explains how models are categorized in the
LLM Cost Optimizer.

The purpose is to recommend lower-cost models without
unnecessarily sacrificing output quality.

Quality tiers are separate from pricing tiers. A more
expensive model is not automatically better for every task.

## 2. Quality Categories

### Frontier

Models intended for complex reasoning, difficult coding,
advanced agentic workflows and tasks requiring high reliability.

Typical use cases:
- Complex code generation
- Multi-step agentic workflows
- Difficult reasoning
- Complex RAG and Q&A

### Mid-tier

Models intended to balance quality, speed and cost.

Typical use cases:
- General-purpose chat
- Summarisation
- Standard code generation
- Information extraction
- RAG and Q&A

### Small

Models intended for simple, repetitive and cost-sensitive
workloads.

Typical use cases:
- Classification
- Basic information extraction
- Short summaries
- Simple chat
- High-volume repetitive requests

## 3. Task-Specific Evaluation

A model should not receive the same quality rating for
every task automatically.

We evaluate models across:

| Task | Evaluation criteria |
|---|---|
| Chat | Instruction following, coherence, relevance |
| Classification / Extraction | Accuracy, structured output validity |
| Summarisation | Factual consistency, coverage, conciseness |
| Code Generation | Correctness, problem-solving, code quality |
| RAG / Q&A | Groundedness, retrieval accuracy, factual consistency |
| Agentic / Multi-step | Tool use, planning, task completion |

## 4. Model Evaluation Method

Model recommendations should consider:

1. Public benchmark performance.
2. Official provider model documentation.
3. Model capabilities and limitations.
4. Context window and supported features.
5. Cost relative to other suitable models.

Benchmark results should be compared only when the
benchmark methodology and evaluation conditions are
reasonably comparable.

Sources such as Artificial Analysis can help compare
models across knowledge work, coding, science and general
capabilities.

Benchmark results are supporting evidence, not guarantees
of performance on an individual workload.

Benchmark reference:
https://artificialanalysis.ai/

## 5. Initial Model Tier Assignments

The model catalogue in `src/lib/models/model-catalog.ts`
contains the initial model classifications.

Each model is assigned an initial overall quality tier:
- Frontier
- Mid-tier
- Small

These classifications are starting estimates based on
publicly documented capabilities, available benchmark
evidence and model positioning.

The overall tier must not be treated as a definitive
ranking for every task.

Task-specific recommendations should be conservative.
A model should only be recommended as a cheaper
replacement when its capabilities are suitable for the
workload's task type and quality requirement.

Models with preview availability should be treated
cautiously and should not automatically be recommended
for production workloads.

## 6. Provider Documentation

OpenAI:
https://developers.openai.com/api/docs/models

Anthropic:
https://platform.claude.com/docs/en/about-claude/models/overview

Google Gemini:
https://ai.google.dev/gemini-api/docs/models

Mistral:
https://docs.mistral.ai/getting-started/models/models_overview/

DeepSeek:
https://api-docs.deepseek.com/

Groq:
https://console.groq.com/docs/models

## 7. Important Limitations

- Model capabilities change over time.
- Benchmark scores do not guarantee performance on every
  customer workload.
- A model may perform differently across task categories.
- Preview models should not automatically be recommended
  for production workloads.
- Quality classifications are initial estimates until
  supported by benchmark evidence.
- Provider model availability and API identifiers must be
  checked before production use.

## 8. Future Improvements

- Add benchmark scores and source links for each model.
- Evaluate models using representative workload examples.
- Add task-specific quality recommendations.
- Reassess model tiers when providers release new models.
- Collect evaluation results to improve recommendation
  confidence.
