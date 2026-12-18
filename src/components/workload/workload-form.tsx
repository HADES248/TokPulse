"use client";

import { useEffect, useState } from "react";
import type { ExtractedWorkload } from "@/lib/ai/workload-schema";

interface ExtractionResponse {
  success: boolean;
  data?: {
    workloads: ExtractedWorkload[];
  };
  meta?: {
    generationLatencyMs: number;
    totalApiProcessingMs: number;
  };
  error?: string;
}

function isInferred(
  workload: ExtractedWorkload,
  field: string
) {
  return workload.inferredFields.includes(
    field as (typeof workload.inferredFields)[number]
  );
}

export default function WorkloadForm() {
  const [description, setDescription] = useState("");
  const [isExtracting, setIsExtracting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ExtractionResponse | null>(null);
  const [editingWorkload, setEditingWorkload] = useState<number | null>(null);
  const [workloads, setWorkloads] = useState<ExtractedWorkload[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const saved = localStorage.getItem("tokpulse-extracted-workloads");

      if (saved) {
        try {
          setWorkloads(JSON.parse(saved) as ExtractedWorkload[]);
        } catch {
          localStorage.removeItem("tokpulse-extracted-workloads");
        }
      }

      setIsLoaded(true);
    }, 0);

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(
      "tokpulse-extracted-workloads",
      JSON.stringify(workloads)
    );
  }, [workloads, isLoaded]);

  async function extractWorkloads() {
    if (!description.trim()) {
      setError("Please describe your AI usage first.");
      return;
    }

    setIsExtracting(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/ai/extract-workloads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: description }),
      });

      const data: ExtractionResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Could not extract workloads.");
      }

      setResult(data);
      setWorkloads(data.data?.workloads ?? []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsExtracting(false);
    }
  }

  return (
    <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">

        {/* Navigation */}
        <nav className="flex items-center justify-between border-b border-border pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-arctic text-deep-teal">
              <span className="text-xl font-bold">T</span>
            </div>
            <span className="text-xl font-bold tracking-tight">
              TokPulse
            </span>
          </div>

          <span className="rounded-full border border-border bg-white px-4 py-2 text-xs font-medium text-sea-teal">
            LLM Cost Optimizer
          </span>
        </nav>

        {/* Hero */}
        <section className="mx-auto max-w-3xl py-20 text-center sm:py-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-ice px-4 py-2 text-xs font-semibold text-sea-teal">
            <span className="h-2 w-2 rounded-full bg-sea-teal" />
            INTELLIGENT LLM COST ANALYSIS
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-deep-teal sm:text-6xl">
            Your AI spending,
            <br />
            <span className="text-sea-teal">
              under control.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Describe how your application uses AI. TokPulse will
            understand your workloads and uncover opportunities
            to optimize your LLM spending.
          </p>

          {/* Input Card */}
          <div className="mt-12 rounded-2xl border border-border bg-white p-5 text-left shadow-sm sm:p-7">
            <div className="mb-4 flex items-center justify-between gap-3">
              <label
                htmlFor="workload-description"
                className="text-sm font-semibold text-deep-teal"
              >
                Describe your AI workloads
              </label>

              <span className="text-xs text-muted">
                Powered by Gemini
              </span>
            </div>

            <textarea
              id="workload-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={8000}
              rows={7}
              placeholder="Example: We handle 50,000 customer support requests monthly. Each request uses approximately 2,000 input tokens and 500 output tokens. We currently use GPT-6.2 Sol and good enough quality is fine. Around 40% of the input is repeated..."
              className="w-full resize-y rounded-xl border border-border bg-background p-4 text-sm leading-7 text-deep-teal outline-none transition placeholder:text-gray-400 focus:border-sea-teal focus:ring-2 focus:ring-arctic"
            />

            <div className="mt-3 flex items-center justify-between text-xs text-muted">
              <span>Include multiple AI use cases in one description.</span>
              <span>{description.length}/8000</span>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={extractWorkloads}
              disabled={isExtracting || !description.trim()}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-deep-teal px-6 py-4 text-sm font-semibold text-white transition hover:bg-sea-teal disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isExtracting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Analyzing your workloads...
                </>
              ) : (
                <>
                  Analyze my workloads
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>

            {isExtracting && (
              <p className="mt-3 text-center text-xs text-muted">
                This may take a few seconds while AI processes your description.
              </p>
            )}
          </div>

          {/* Trust indicators */}
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-muted">
            <span>✓ No manual configuration required</span>
            <span>✓ Multiple workloads supported</span>
            <span>✓ Transparent cost calculations</span>
          </div>
        </section>

        {/* Extraction Results - temporary preview */}
        {/* Editable Workload Results */}
        {workloads.length > 0 && (
          <section className="mx-auto mb-16 max-w-4xl space-y-5">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-deep-teal">
                  Your extracted workloads
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Review the information before proceeding.
                </p>
              </div>

              <span className="rounded-full bg-ice px-4 py-2 text-sm font-medium text-sea-teal">
                {workloads.length} workloads found
              </span>
            </div>

            {workloads.map((workload, index) => (
              <article
                key={index}
                className="rounded-2xl border border-border bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-sea-teal">
                      Workload {index + 1}
                    </span>

                    <h3 className="mt-1 text-xl font-bold text-deep-teal">
                      {workload.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setWorkloads((current) =>
                        current.filter((_, i) => i !== index)
                      )
                    }
                    className="text-sm font-medium text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">

                  {(
                    [
                      ["name", "Workload name"],
                      ["providerId", "Provider"],
                      ["modelId", "Model ID"],
                      ["requestsPerMonth", "Monthly requests"],
                      ["inputTokensPerRequest", "Input tokens / request"],
                      ["outputTokensPerRequest", "Output tokens / request"],
                      ["taskType", "Task type"],
                      ["qualityRequirement", "Quality requirement"],
                      ["repeatedInputPercentage", "Repeated input (%)"],
                      ["batchEligiblePercentage", "Batch eligible (%)"],
                    ] as const
                  ).map(([field, label]) => {
                    const value = workload[field];

                    return (
                      <div key={field} className="space-y-2">
                        <label className="text-sm font-medium text-slate">
                          {label}
                        </label>

                        {editingWorkload === index ? (
                          <input
                            type={
                              typeof value === "number" ? "number" : "text"
                            }
                            min={0}
                            max={
                              field === "repeatedInputPercentage" ||
                                field === "batchEligiblePercentage"
                                ? 100
                                : undefined
                            }
                            value={value}
                            onChange={(event) => {
                              const nextValue =
                                typeof value === "number"
                                  ? event.target.value === ""
                                    ? 0
                                    : Number(event.target.value)
                                  : event.target.value;

                              setWorkloads((current) =>
                                current.map((item, i) =>
                                  i === index
                                    ? {
                                      ...item,
                                      [field]: nextValue,
                                      inferredFields: item.inferredFields.filter(
                                        (inferred) => inferred !== field
                                      ),
                                    }
                                    : item
                                )
                              );
                            }}
                            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-sea-teal"
                          />
                        ) : (
                          <div className="flex min-h-10 items-center justify-between gap-2 rounded-lg bg-background px-3 py-2">
                            <span className="break-all text-sm text-deep-teal">
                              {String(value)}
                            </span>

                            {isInferred(workload, field) && (
                              <span className="shrink-0 rounded-full bg-amber-50 px-2 py-1 text-xs text-amber-700">
                                Inferred
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex justify-end">
                  {editingWorkload === index ? (
                    <button
                      type="button"
                      onClick={() => setEditingWorkload(null)}
                      className="rounded-lg bg-deep-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-sea-teal"
                    >
                      Save changes
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditingWorkload(index)}
                      className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-deep-teal hover:bg-ice"
                    >
                      Edit workload
                    </button>
                  )}
                </div>
              </article>
            ))}

            {result?.meta && (
              <div className="rounded-xl border border-border bg-ice p-4 text-sm text-deep-teal">
                <strong>AI generation latency:</strong>{" "}
                {result.meta.generationLatencyMs} ms
              </div>
            )}

          </section>
        )}
        {/* Footer */}
        <footer className="border-t border-border py-6 text-center text-xs text-muted">
          TokPulse — Make every token count.
        </footer>
      </div>
    </main>
  );
}
