export interface SiteConfig {
  name: string;
  legalName: string;
  shortMark: string;
  domain: string;
  email: string;
  supportEmail: string;
  operatingMode: string;
  location: string;
  registeredAddress: string;
  tagline: string;
  description: string;
}

export const siteConfig: SiteConfig = {
  name: 'IT Conduit',
  legalName: 'IT Conduit Sdn Bhd',
  shortMark: 'IC',
  domain: 'https://itconduitsdnbhd.com',
  email: 'info@itconduitsdnbhd.com',
  supportEmail: 'support@itconduitsdnbhd.com',
  operatingMode: 'Kuala Lumpur, Malaysia · APAC & Global Delivery',
  location: 'Kuala Lumpur, Malaysia',
  registeredAddress:
    '1-23-5, Menara Bangkok Bank, Berjaya Central Park, No. 105, Jalan Ampang, 50450 Kuala Lumpur, Malaysia',
  tagline: 'Enterprise Messaging, API Gateways & Private LLM Infrastructure',
  description:
    'IT Conduit Sdn Bhd engineers high-throughput enterprise messaging pipelines, low-latency API gateways, private LLM infrastructure, and 24/7 managed IT services.',
};
