import WorkloadForm from "@/components/workload/workload-form";

export default function Home() {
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

        {/* Static Hero Content */}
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
        </section>

        {/* Interactive Workload Form */}
        <WorkloadForm />

        {/* Trust Indicators */}
        <div className="mb-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-muted">
          <span>✓ No manual configuration required</span>
          <span>✓ Multiple workloads supported</span>
          <span>✓ Transparent cost calculations</span>
        </div>

        {/* Footer */}
        <footer className="border-t border-border py-6 text-center text-xs text-muted">
          TokPulse — Make every token count.
        </footer>

      </div>
    </main>
  );
}