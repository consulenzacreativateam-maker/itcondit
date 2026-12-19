export type ServiceIconType = 'messaging' | 'api' | 'llm' | 'cloud';

export interface ServicePillar {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  icon: ServiceIconType;
  summary: string;
  metricsBadge: string;
  deliverables: string[];
  outcomes: string[];
  stack: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'messaging',
    slug: 'messaging',
    title: 'Enterprise Messaging & Event Conduits',
    shortTitle: 'Messaging Conduits',
    icon: 'messaging',
    summary:
      'High-throughput event buses and omnichannel transactional messaging pipelines engineered for guaranteed delivery, ordering, and zero message loss.',
    metricsBadge: '99.99% Delivery SLA',
    deliverables: [
      'Apache Kafka, RabbitMQ, and NATS JetStream cluster architecture',
      'Transactional SMS, WhatsApp Business API, and SMTP relay pipelines',
      'Idempotent consumer design, dead-letter queues, and replay tooling',
      'Real-time delivery telemetry, lag alerting, and throughput autoscaling',
    ],
    outcomes: [
      'Sub-50ms p99 internal event propagation across distributed microservices',
      'Zero duplicate notifications during network partitions or failovers',
      'Unified audit trail for regulated financial and logistics notifications',
    ],
    stack: ['Kafka', 'RabbitMQ', 'NATS', 'Redis Streams', 'WhatsApp API', 'OpenTelemetry'],
  },
  {
    id: 'api-gateways',
    slug: 'api-gateways',
    title: 'API Gateways & Systems Integration',
    shortTitle: 'API Gateways',
    icon: 'api',
    summary:
      'Hardened API management layers and middleware adapters that unify legacy ERPs, partner webhooks, and modern cloud microservices behind zero-trust controls.',
    metricsBadge: '<12ms Gateway Overhead',
    deliverables: [
      'Kong, Envoy, and AWS API Gateway deployment with mTLS & OAuth2/OIDC',
      'Token-bucket rate limiting, schema validation, and request transformation',
      'Bi-directional ERP, payment rail, and core-banking adapter services',
      'Automated OpenAPI 3.1 contracts, versioning, and partner developer portals',
    ],
    outcomes: [
      '4x faster partner onboarding with standardized API contracts and sandboxes',
      'Centralized DDoS mitigation, JWT verification, and anomaly throttling',
      'Clean decoupling of legacy monoliths without operational downtime',
    ],
    stack: ['Kong', 'Envoy', 'GraphQL', 'gRPC', 'OAuth 2.1', 'TypeScript / Go'],
  },
  {
    id: 'llm-systems',
    slug: 'llm-systems',
    title: 'Private LLM & Enterprise AI Infrastructure',
    shortTitle: 'Private LLM Systems',
    icon: 'llm',
    summary:
      'Production-grade LLM routing gateways, private VPC model hosting, and grounded RAG pipelines designed for strict data sovereignty and cost control.',
    metricsBadge: '100% VPC Data Residency',
    deliverables: [
      'Multi-provider LLM gateway with semantic caching and automatic fallback',
      'Private RAG pipelines over internal SOPs, contracts, and SQL/vector stores',
      'PII/confidentiality redaction guardrails and prompt-injection filtering',
      'Per-department token metering, eval harnesses, and citation verification',
    ],
    outcomes: [
      'Up to 45% reduction in monthly inference spend via smart model routing',
      'Zero customer data leaves designated Malaysian or APAC VPC boundaries',
      'Verifiable, source-cited AI responses ready for compliance audits',
    ],
    stack: ['vLLM', 'LiteLLM', 'pgvector', 'Qdrant', 'LangGraph', 'Kubernetes GPU'],
  },
  {
    id: 'managed-it',
    slug: 'managed-it',
    title: 'Managed Cloud & Enterprise IT Services',
    shortTitle: 'Managed IT & Cloud',
    icon: 'cloud',
    summary:
      '24/7 site reliability engineering, hybrid-cloud infrastructure management, and security hardening built for Malaysian and regional enterprises.',
    metricsBadge: '24/7 SRE Coverage',
    deliverables: [
      'Terraform-managed AWS, GCP, Azure, and private bare-metal clusters',
      'Kubernetes hardening, zero-trust VPN/WireGuard mesh, and IAM governance',
      'Automated multi-region backups, disaster recovery drills, and RPO/RTO SLAs',
      'PDPA, ISO 27001, and BNM RMiT-aligned logging and vulnerability patching',
    ],
    outcomes: [
      '99.95%+ production uptime backed by proactive observability and runbooks',
      'Elimination of configuration drift via GitOps and immutable infrastructure',
      'Predictable cloud spend through rightsizing and FinOps governance',
    ],
    stack: ['Terraform', 'Kubernetes', 'Prometheus', 'Grafana', 'Linux', 'Cloudflare'],
  },
];

export const ENGAGEMENT_STAGES = [
  {
    step: '01',
    title: 'Conduit Discovery & Audit',
    description:
      'We map your existing message flows, API bottlenecks, data residency rules, and cloud topology into a concrete architecture blueprint.',
  },
  {
    step: '02',
    title: 'Hardened Build & Integration',
    description:
      'Our engineers implement Terraform-provisioned gateways, event brokers, and private LLM pipelines with automated CI/CD and load testing.',
  },
  {
    step: '03',
    title: 'Cutover & Shadow Verification',
    description:
      'Zero-downtime traffic shadowing, dead-letter replay verification, and failover drills ensure production readiness before full cutover.',
  },
  {
    step: '04',
    title: '24/7 SRE & Continuous Tuning',
    description:
      'Ongoing SLA monitoring, model/API cost optimization, security patching, and quarterly architecture reviews.',
  },
];
