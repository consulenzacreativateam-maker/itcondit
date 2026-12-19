import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';
import { SERVICE_PILLARS, ENGAGEMENT_STAGES } from '@/data/services';
import { CASE_STUDIES } from '@/data/case-studies';
import { INQUIRY_TEMPLATES } from '@/lib/mailto';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { MailtoButton } from '@/components/ui/MailtoButton';
import { ConduitHeroVisual } from '@/components/ui/ConduitHeroVisual';
import { ConduitArchitectureSvg } from '@/components/ui/ConduitArchitectureSvg';

export const metadata = buildPageMetadata({
  title: 'Enterprise Messaging, API Gateways & Private LLM Infrastructure',
  description:
    'IT Conduit Sdn Bhd engineers high-throughput enterprise messaging buses, low-latency API gateways, private LLM infrastructure, and 24/7 managed IT services.',
  path: '/',
});

const TRUST_METRICS = [
  { value: '99.99%', label: 'Messaging & API SLA' },
  { value: '<12ms', label: 'Gateway Routing Overhead' },
  { value: '100%', label: 'Private VPC Data Residency' },
  { value: '24/7', label: 'SRE & Incident Response' },
];

export default function HomePage() {
  const primaryInquiry = INQUIRY_TEMPLATES[0];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950 text-white">
        <div className="bg-conduit-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              IT Conduit Sdn Bhd · Kuala Lumpur &amp; APAC
            </div>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              The Reliable Conduit for Enterprise{' '}
              <span className="text-emerald-400">Messaging, APIs &amp; Private LLMs</span>.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              We design, deploy, and operate mission-critical IT infrastructure: high-throughput
              messaging buses, zero-trust API gateways, sovereign VPC LLM platforms, and 24/7
              managed cloud operations.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MailtoButton
                label="Request Architecture Proposal"
                subject={primaryInquiry.subject}
                body={primaryInquiry.body}
              />
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-emerald-500/60 hover:bg-slate-800"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ConduitHeroVisual />
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-slate-200 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {TRUST_METRICS.map((item) => (
            <div key={item.label} className="px-6 py-7 text-center">
              <p className="font-mono text-2xl font-bold text-emerald-700 sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Core Capabilities"
          title="End-to-End Conduit & IT Infrastructure"
          description="Built for organizations that cannot afford dropped messages, brittle API integrations, or unmonitored AI endpoints."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICE_PILLARS.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-all hover:border-emerald-500/50 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <ServiceIcon type={service.icon} />
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                    {service.metricsBadge}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {service.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/services#${service.slug}`}
                  className="text-xs font-semibold text-emerald-700 hover:text-emerald-600"
                >
                  Details &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Diagram Section */}
      <section className="border-y border-slate-200 bg-slate-100/70 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="System Topology"
            title="Unified Routing Across Messages, APIs & LLMs"
            description="Every request and event passes through observable, policy-enforced conduits with automated failover and audit logging."
            align="center"
          />
          <div className="mt-10">
            <ConduitArchitectureSvg />
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Production Impact"
            title="Selected Engineering Outcomes"
            description="Measurable throughput, latency, and cost-efficiency improvements delivered for enterprise clients."
          />
          <Link
            href="/case-studies"
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-600"
          >
            View all case studies &rarr;
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  {study.sector}
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{study.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{study.solution}</p>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                {study.impactMetrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-sm font-bold text-slate-900">{metric.value}</p>
                    <p className="text-[11px] text-slate-500">{metric.label}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Engagement Process */}
      <section className="border-t border-slate-800 bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Delivery Model"
            title="From Architecture Audit to 24/7 Operations"
            description="A predictable four-stage engineering lifecycle designed to eliminate cutover risk."
            dark
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <span className="font-mono text-xs font-bold text-emerald-400">
                  STEP {stage.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-white">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{stage.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-7">
            <div>
              <h3 className="text-lg font-bold text-white">
                Ready to modernize your messaging, API, or LLM stack?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Speak directly with our Kuala Lumpur engineering team at info@itconduitsdnbhd.com.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <MailtoButton
                label="Start a Conversation"
                subject={primaryInquiry.subject}
                body={primaryInquiry.body}
              />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:border-emerald-400"
              >
                Contact Desk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
