import { buildPageMetadata } from '@/lib/seo';
import { CASE_STUDIES } from '@/data/case-studies';
import { INQUIRY_TEMPLATES } from '@/lib/mailto';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MailtoButton } from '@/components/ui/MailtoButton';

export const metadata = buildPageMetadata({
  title: 'Case Studies | Production Deployments',
  description:
    'Explore how IT Conduit Sdn Bhd delivers high-throughput messaging, unified API gateways, and private VPC LLM systems for enterprise clients.',
  path: '/case-studies/',
});

export default function CaseStudiesPage() {
  const inquiry = INQUIRY_TEMPLATES[0];

  return (
    <>
      <section className="border-b border-slate-800 bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Case Studies"
            title="Verified Production Architectures"
            description="Representative enterprise deployments across financial messaging, regional logistics APIs, and sovereign LLM platforms."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
        {CASE_STUDIES.map((study) => (
          <article
            key={study.id}
            className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                {study.sector}
              </span>
              <div className="flex flex-wrap gap-2">
                {study.architectureTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <h2 className="mt-3 text-2xl font-bold text-slate-900">{study.title}</h2>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Operational Challenge
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{study.challenge}</p>
              </div>
              <div className="rounded-xl bg-emerald-50/60 p-5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  Engineered Solution
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{study.solution}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
              {study.impactMetrics.map((metric) => (
                <div key={metric.label} className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="font-mono text-2xl font-bold text-emerald-700">{metric.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-600">{metric.label}</p>
                </div>
              ))}
            </div>
          </article>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-slate-800 bg-slate-950 p-8 text-white">
          <div>
            <h3 className="text-xl font-bold">Need a similar architecture for your organization?</h3>
            <p className="mt-1 text-sm text-slate-300">
              Request a technical briefing or reference architecture review with our engineers.
            </p>
          </div>
          <MailtoButton
            label="Request Technical Briefing"
            subject={inquiry.subject}
            body={inquiry.body}
          />
        </div>
      </section>
    </>
  );
}
