import { buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { ENGAGEMENT_STAGES } from '@/data/services';
import { INQUIRY_TEMPLATES } from '@/lib/mailto';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MailtoButton } from '@/components/ui/MailtoButton';

export const metadata = buildPageMetadata({
  title: 'About IT Conduit Sdn Bhd',
  description:
    'Learn about IT Conduit Sdn Bhd — a Malaysian enterprise IT and systems engineering firm specializing in messaging conduits, API gateways, and private LLM infrastructure.',
  path: '/about/',
});

const PRINCIPLES = [
  {
    title: 'Zero-Trust by Default',
    description:
      'Every API gateway, message broker, and LLM endpoint enforces mutual TLS, strict IAM scoping, and encrypted transit.',
  },
  {
    title: 'Data Sovereignty & Compliance',
    description:
      'Architectures built to align with Malaysia PDPA, ISO 27001 controls, and regional financial data residency mandates.',
  },
  {
    title: 'Observable & Reproducible',
    description:
      '100% Terraform/GitOps provisioning with OpenTelemetry tracing, structured audit logs, and automated failover runbooks.',
  },
];

export default function AboutPage() {
  const inquiry = INQUIRY_TEMPLATES[0];

  return (
    <>
      <section className="border-b border-slate-800 bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="About Us"
            title="Engineering Reliable Digital Conduits for Modern Enterprises"
            description={`${siteConfig.legalName} is a Kuala Lumpur-based IT services and infrastructure engineering company focused on high-availability messaging, APIs, and private AI.`}
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-slate-900">Who We Are</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Modern businesses run on interconnected data flows: customer notifications, partner
              APIs, internal ERP integrations, and increasingly, private large language models. When
              any link in that chain stalls or leaks data, operations grind to a halt.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              <strong>{siteConfig.legalName}</strong> bridges that gap. We serve as the dedicated
              infrastructure and integration partner for enterprises across Malaysia, APAC, and
              global markets—turning fragile point-to-point scripts into resilient, observable, and
              compliant conduits.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Corporate Profile
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Legal Entity</dt>
                <dd className="font-semibold text-slate-900">{siteConfig.legalName}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                <dt className="shrink-0 text-slate-500">Headquarters</dt>
                <dd className="text-right font-semibold text-slate-900">{siteConfig.registeredAddress}</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Core Focus</dt>
                <dd className="font-semibold text-slate-900">Messaging, APIs, LLMs, Cloud</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">General Inquiries</dt>
                <dd className="font-mono text-emerald-700">{siteConfig.email}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Technical Support</dt>
                <dd className="font-mono text-emerald-700">{siteConfig.supportEmail}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold text-slate-900">Engineering Principles</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-slate-200 bg-slate-100/70 p-8">
          <h2 className="text-xl font-bold text-slate-900">How We Engage</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_STAGES.map((stage) => (
              <div key={stage.step}>
                <span className="font-mono text-xs font-bold text-emerald-700">
                  STEP {stage.step}
                </span>
                <h3 className="mt-1 font-bold text-slate-900">{stage.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{stage.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <MailtoButton
              label="Schedule a Scoping Call"
              subject={inquiry.subject}
              body={inquiry.body}
            />
          </div>
        </div>
      </section>
    </>
  );
}
