"use client";
import { useEffect, useState } from "react";
import type { Workload, TaskType, QualityRequirement } from "@/types/workload";
import { modelCatalog } from "@/lib/models/model-catalog";

const STORAGE_KEY = "llm-cost-optimizer-workloads";

const taskOptions: { value: TaskType; label: string }[] = [
  { value: "chat", label: "Chat" },
  { value: "classification_extraction", label: "Classification / Extraction" },
  { value: "summarisation", label: "Summarisation" },
  { value: "code_generation", label: "Code Generation" },
  { value: "rag_qa", label: "RAG / Q&A" },
  { value: "agentic", label: "Agentic / Multi-step" },
];

const qualityOptions: {
  value: QualityRequirement;
  label: string;
}[] = [
    { value: "must_stay_frontier", label: "Must stay frontier" },
    { value: "good_enough", label: "Good enough is fine" },
    { value: "cheapest_that_works", label: "Cheapest that works" },
  ];

const providers = [
  { value: "openai", label: "OpenAI" },
  { value: "anthropic", label: "Anthropic" },
  { value: "gemini", label: "Google Gemini" },
  { value: "mistral", label: "Mistral" },
  { value: "deepseek", label: "DeepSeek" },
  { value: "groq", label: "Groq" },
];

function createDefaultWorkload(): Workload {
  return {
    id: "workload-1",
    name: "Workload 1",
    providerId: "openai",
    modelId: "gpt-6.2-sol",
    requestsPerMonth: 10000,
    inputTokensPerRequest: 1000,
    outputTokensPerRequest: 500,
    taskType: "chat",
    qualityRequirement: "good_enough",
    repeatedInputPercentage: 0,
    batchEligiblePercentage: 0,
  };
}

export default function WorkloadForm() {
  const [workloads, setWorkloads] = useState<Workload[]>([
    createDefaultWorkload(),
  ]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved workloads after the component mounts.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed: unknown = JSON.parse(saved);

        if (Array.isArray(parsed) && parsed.length > 0) {
          // Loading persisted browser data after mounting is intentional.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setWorkloads(parsed as Workload[]);
        }
      }
    } catch {
      console.error("Could not load saved workloads.");
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save whenever workloads change, but only after initial loading.
  useEffect(() => {
    if (!isLoaded) return;

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(workloads)
    );
  }, [workloads, isLoaded]);

  function updateWorkload(
    id: string,
    updates: Partial<Workload>
  ) {
    setWorkloads((current) =>
      current.map((workload) =>
        workload.id === id
          ? { ...workload, ...updates }
          : workload
      )
    );
  }

  function addWorkload() {
    const newNumber = workloads.length + 1;

    const newWorkload: Workload = {
      ...createDefaultWorkload(),
      id: crypto.randomUUID(),
      name: `Workload ${newNumber}`,
    };

    setWorkloads((current) => [...current, newWorkload]);
  }

  function removeWorkload(id: string) {
    setWorkloads((current) =>
      current.filter((workload) => workload.id !== id)
    );
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-6 py-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          LLM Workload Configuration
        </h1>
        <p className="text-sm text-gray-500">
          Add your existing AI workloads to estimate and optimize
          your monthly API spending.
        </p>
      </header>

      {workloads.map((workload) => {
        const availableModels = modelCatalog.filter(
          (model) => model.providerId === workload.providerId
        );

        return (
          <section
            key={workload.id}
            className="space-y-6 rounded-xl border border-gray-200 p-6 dark:border-gray-800"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold">
                {workload.name}
              </h2>

              {workloads.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeWorkload(workload.id)}
                  className="text-sm text-red-500 hover:text-red-600"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Workload name
                </label>
                <input
                  value={workload.name}
                  onChange={(event) =>
                    updateWorkload(workload.id, {
                      name: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border bg-transparent px-3 py-2"
                  placeholder="Customer support chatbot"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Provider
                </label>
                <select
                  value={workload.providerId}
                  onChange={(event) => {
                    const nextProvider = event.target.value;
                    const firstModel = modelCatalog.find(
                      (model) => model.providerId === nextProvider
                    );

                    updateWorkload(workload.id, {
                      providerId: nextProvider,
                      modelId: firstModel?.id ?? "",
                    });
                  }}
                  className="w-full rounded-lg border bg-transparent px-3 py-2"
                >
                  {providers.map((provider) => (
                    <option
                      key={provider.value}
                      value={provider.value}
                    >
                      {provider.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Current model
                </label>
                <select
                  value={workload.modelId}
                  onChange={(event) =>
                    updateWorkload(workload.id, {
                      modelId: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border bg-transparent px-3 py-2"
                >
                  {availableModels.map((model) => (
                    <option key={model.id} value={model.id}>
                      {model.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Task type
                </label>
                <select
                  value={workload.taskType}
                  onChange={(event) =>
                    updateWorkload(workload.id, {
                      taskType: event.target.value as TaskType,
                    })
                  }
                  className="w-full rounded-lg border bg-transparent px-3 py-2"
                >
                  {taskOptions.map((task) => (
                    <option key={task.value} value={task.value}>
                      {task.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Monthly requests
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={workload.requestsPerMonth}
                  onChange={(e) =>
                    updateWorkload(workload.id, {
                      requestsPerMonth:
                        e.target.value === "" ? 0 : Number(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Average input tokens per request
                </label>
                <input
                  type="number"
                  min="0"
                  value={workload.inputTokensPerRequest}
                  onChange={(event) =>
                    updateWorkload(workload.id, {
                      inputTokensPerRequest: Number(event.target.value),
                    })
                  }
                  className="w-full rounded-lg border bg-transparent px-3 py-2"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Average output tokens per request
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={workload.outputTokensPerRequest}
                  onChange={(e) =>
                    updateWorkload(workload.id, {
                      outputTokensPerRequest:
                        e.target.value === "" ? 0 : Number(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Quality requirement
                </label>
                <select
                  value={workload.qualityRequirement}
                  onChange={(event) =>
                    updateWorkload(workload.id, {
                      qualityRequirement:
                        event.target.value as QualityRequirement,
                    })
                  }
                  className="w-full rounded-lg border bg-transparent px-3 py-2"
                >
                  {qualityOptions.map((quality) => (
                    <option
                      key={quality.value}
                      value={quality.value}
                    >
                      {quality.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Repeated input prefix (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.repeatedInputPercentage}
                  onChange={(event) =>
                    updateWorkload(workload.id, {
                      repeatedInputPercentage: Number(
                        event.target.value
                      ),
                    })
                  }
                  className="w-full rounded-lg border bg-transparent px-3 py-2"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Requests that can wait up to 24 hours (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.batchEligiblePercentage}
                  onChange={(event) =>
                    updateWorkload(workload.id, {
                      batchEligiblePercentage: Number(
                        event.target.value
                      ),
                    })
                  }
                  className="w-full rounded-lg border bg-transparent px-3 py-2"
                />
              </div>
            </div>
          </section>
        );
      })}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={addWorkload}
          className="rounded-lg border px-5 py-3 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-900"
        >
          + Add another workload
        </button>

        <p className="text-sm text-gray-500">
          {isLoaded ? "Changes are saved in this browser." : "Loading saved data..."}
        </p>
      </div>
    </main>
  );
}
