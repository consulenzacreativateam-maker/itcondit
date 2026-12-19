import { siteConfig } from '@/config/site';

export interface InquiryTemplate {
  id: string;
  label: string;
  subject: string;
  body: string;
}

export function buildMailtoHref(subject: string, body: string, recipient = siteConfig.email): string {
  const params = new URLSearchParams({
    subject,
    body,
  });
  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
}

export const INQUIRY_TEMPLATES: InquiryTemplate[] = [
  {
    id: 'general',
    label: 'Architecture & Proposal',
    subject: 'Enterprise IT & Conduit Architecture Inquiry',
    body: [
      'Hello IT Conduit Sdn Bhd Team,',
      '',
      'We would like to discuss an engineering engagement covering:',
      '- Primary Track (Messaging / API Gateway / Private LLM / Managed IT):',
      '- Current Infrastructure & Scale:',
      '- Target Timeline:',
      '- Contact Name & Company:',
      '',
      'Please share your availability for a technical scoping call.',
    ].join('\n'),
  },
  {
    id: 'messaging',
    label: 'Enterprise Messaging',
    subject: 'Enterprise Messaging & Event Conduit Inquiry',
    body: [
      'Hello IT Conduit Sdn Bhd Team,',
      '',
      'We are looking to deploy or modernize our messaging infrastructure:',
      '- Channels / Brokers (Kafka, RabbitMQ, WhatsApp/SMS, Webhooks):',
      '- Daily Message Volume:',
      '- Latency & Delivery SLA Requirements:',
      '- Company & Contact Name:',
    ].join('\n'),
  },
  {
    id: 'api',
    label: 'API Gateways & Integration',
    subject: 'API Gateway & Systems Integration Inquiry',
    body: [
      'Hello IT Conduit Sdn Bhd Team,',
      '',
      'We need support with enterprise API architecture:',
      '- Scope (API Gateway, mTLS/OAuth2, Legacy ERP Integration, Rate Limiting):',
      '- Expected Peak RPS:',
      '- Compliance Requirements (PDPA / ISO 27001 / BNM RMiT):',
      '- Company & Contact Name:',
    ].join('\n'),
  },
  {
    id: 'llm',
    label: 'Private LLM & AI Systems',
    subject: 'Private LLM Infrastructure & AI Gateway Inquiry',
    body: [
      'Hello IT Conduit Sdn Bhd Team,',
      '',
      'We are evaluating private LLM and enterprise AI deployment:',
      '- Use Case (LLM Routing Gateway, Private VPC RAG, Workflow Automation):',
      '- Data Residency / VPC Constraints:',
      '- Target Model Ecosystem:',
      '- Company & Contact Name:',
    ].join('\n'),
  },
];
