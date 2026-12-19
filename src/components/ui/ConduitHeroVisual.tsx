export function ConduitHeroVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-xs font-semibold tracking-wider text-slate-200">
            CONDUIT.FABRIC // LIVE TOPOLOGY
          </span>
        </div>
        <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
          99.99% SLA
        </span>
      </div>

      <div className="mt-5 grid gap-3">
        {/* Layer 1: API Ingress */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              01 · API Gateway Ingress
            </span>
            <span className="font-mono text-[11px] text-slate-400">&lt;12ms p95</span>
          </div>
          <p className="mt-1 text-xs text-slate-300">
            mTLS · OAuth 2.1 · Schema Validation · Rate Limiting
          </p>
        </div>

        {/* Connector */}
        <div className="flex justify-center">
          <div className="h-4 w-px bg-gradient-to-b from-emerald-500/70 to-teal-400/70" />
        </div>

        {/* Layer 2: Messaging + LLM Split */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/25 p-3.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
              02 · Messaging Bus
            </span>
            <p className="mt-1 text-xs font-medium text-white">Kafka / NATS / Omnichannel</p>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              18k+ msg/s · DLQ Replay
            </p>
          </div>
          <div className="rounded-xl border border-teal-500/30 bg-teal-950/25 p-3.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
              03 · Private LLM Mesh
            </span>
            <p className="mt-1 text-xs font-medium text-white">VPC Router &amp; RAG Engine</p>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              PII Redaction · Semantic Cache
            </p>
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-center">
          <div className="h-4 w-px bg-gradient-to-b from-teal-400/70 to-slate-600" />
        </div>

        {/* Layer 3: Managed Cloud */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
              04 · Managed Cloud &amp; SRE Operations
            </span>
            <span className="font-mono text-[11px] text-emerald-400">24/7 Active</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Kubernetes · Terraform · PDPA &amp; ISO 27001 Telemetry
          </p>
        </div>
      </div>
    </div>
  );
}
