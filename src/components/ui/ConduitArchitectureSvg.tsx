export function ConduitArchitectureSvg() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
          Reference Conduit Architecture
        </span>
        <span className="font-mono text-xs text-emerald-700">
          Zero-Trust · Multi-Region Ready
        </span>
      </div>
      <svg
        viewBox="0 0 860 280"
        role="img"
        aria-label="IT Conduit reference architecture connecting API Gateways, Messaging Brokers, Private LLM Gateways, and Enterprise Systems"
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="conduitGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#0d9488" />
          </linearGradient>
        </defs>

        {/* Connecting lines */}
        <path d="M180 140 L250 140" stroke="url(#conduitGrad)" strokeWidth="2.5" strokeDasharray="5 4" />
        <path d="M430 140 L500 72" stroke="#059669" strokeWidth="2.5" />
        <path d="M430 140 L500 208" stroke="#0d9488" strokeWidth="2.5" />
        <path d="M680 72 L730 115" stroke="#64748b" strokeWidth="2" />
        <path d="M680 208 L730 165" stroke="#64748b" strokeWidth="2" />

        {/* Node 1: Clients & Partners */}
        <rect x="20" y="92" width="160" height="96" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="100" y="126" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">
          Apps &amp; Partners
        </text>
        <text x="100" y="148" textAnchor="middle" fill="#475569" fontSize="11">
          Web, Mobile, ERP
        </text>
        <text x="100" y="166" textAnchor="middle" fill="#059669" fontSize="10" fontFamily="monospace">
          HTTPS / mTLS
        </text>

        {/* Node 2: API Gateway */}
        <rect x="250" y="84" width="180" height="112" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
        <text x="340" y="118" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="700">
          API GATEWAY
        </text>
        <text x="340" y="142" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
          Auth &amp; Routing
        </text>
        <text x="340" y="164" textAnchor="middle" fill="#94a3b8" fontSize="11">
          OAuth 2.1 · Rate Limits
        </text>
        <text x="340" y="180" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
          &lt;12ms overhead
        </text>

        {/* Node 3A: Messaging Conduit */}
        <rect x="500" y="24" width="180" height="96" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
        <text x="590" y="54" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="monospace" fontWeight="700">
          MESSAGING BUS
        </text>
        <text x="590" y="76" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">
          Kafka / WhatsApp / SMS
        </text>
        <text x="590" y="96" textAnchor="middle" fill="#475569" fontSize="11">
          Idempotent + DLQ Replay
        </text>

        {/* Node 3B: Private LLM */}
        <rect x="500" y="160" width="180" height="96" rx="12" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.5" />
        <text x="590" y="190" textAnchor="middle" fill="#0f766e" fontSize="10" fontFamily="monospace" fontWeight="700">
          PRIVATE LLM
        </text>
        <text x="590" y="212" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">
          VPC Router &amp; RAG
        </text>
        <text x="590" y="232" textAnchor="middle" fill="#475569" fontSize="11">
          PII Redaction · Caching
        </text>

        {/* Node 4: Managed SRE */}
        <rect x="730" y="92" width="110" height="96" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="785" y="128" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">
          24/7 SRE
        </text>
        <text x="785" y="148" textAnchor="middle" fill="#475569" fontSize="10">
          Observability
        </text>
        <text x="785" y="166" textAnchor="middle" fill="#059669" fontSize="10" fontFamily="monospace">
          99.99% SLA
        </text>
      </svg>
    </div>
  );
}
