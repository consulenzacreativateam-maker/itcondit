export interface CaseStudy {
  id: string;
  sector: string;
  title: string;
  challenge: string;
  solution: string;
  impactMetrics: { label: string; value: string }[];
  architectureTags: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'fintech-messaging-conduit',
    sector: 'Regional Fintech & Payments',
    title: 'High-Throughput Transactional Messaging & OTP Conduit',
    challenge:
      'A fast-growing payment processor experienced OTP delays during peak settlement windows and lacked failover between regional SMS and WhatsApp carriers.',
    solution:
      'IT Conduit Sdn Bhd architected a Kafka-backed dispatch pipeline with idempotent message keys, dynamic carrier health scoring, and automated circuit-breaking failover.',
    impactMetrics: [
      { label: 'Peak Throughput', value: '18,000 msg/s' },
      { label: 'Delivery SLA', value: '99.99%' },
      { label: 'P99 Dispatch Latency', value: '140 ms' },
    ],
    architectureTags: ['Apache Kafka', 'Go Workers', 'Multi-Carrier Failover', 'OpenTelemetry'],
  },
  {
    id: 'logistics-api-gateway',
    sector: 'Cross-Border Logistics',
    title: 'Unified Enterprise API Gateway & ERP Integration Hub',
    challenge:
      'Twelve regional warehouse and customs partners integrated via brittle point-to-point scripts, causing frequent webhook drops and inconsistent auth.',
    solution:
      'Deployed a centralized Kong + Envoy API gateway enforcing mTLS, OAuth 2.1, schema validation, and an async webhook retry queue fronting legacy ERP systems.',
    impactMetrics: [
      { label: 'Partner Onboarding', value: '4x Faster' },
      { label: 'Gateway Overhead', value: '9 ms' },
      { label: 'Webhook Loss Rate', value: '0.00%' },
    ],
    architectureTags: ['Kong Gateway', 'mTLS / OAuth2', 'gRPC Adapters', 'Webhook Replay'],
  },
  {
    id: 'enterprise-private-llm',
    sector: 'Legal & Corporate Advisory',
    title: 'Private VPC LLM Gateway & Cited Knowledge Engine',
    challenge:
      'Advisory teams needed AI-assisted contract and regulatory search across 400,000+ internal documents without exposing client data to public SaaS endpoints.',
    solution:
      'Built a sovereign VPC LLM gateway with PII redaction, hybrid BM25 + pgvector retrieval, strict document ACL enforcement, and inline page-level citations.',
    impactMetrics: [
      { label: 'Data Residency', value: '100% Private' },
      { label: 'Inference Cost Saved', value: '42%' },
      { label: 'Research Turnaround', value: '68% Faster' },
    ],
    architectureTags: ['vLLM', 'LiteLLM Gateway', 'pgvector', 'PII Guardrails'],
  },
];
