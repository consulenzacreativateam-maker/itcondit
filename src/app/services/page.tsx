import { buildPageMetadata } from '@/lib/seo';
import { SERVICE_PILLARS } from '@/data/services';
import { INQUIRY_TEMPLATES } from '@/lib/mailto';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { MailtoButton } from '@/components/ui/MailtoButton';
import { ConduitArchitectureSvg } from '@/components/ui/ConduitArchitectureSvg';

export const metadata = buildPageMetadata({
  title: 'Services | Messaging, API Gateways, Private LLM & Managed IT',
  description:
    'Detailed engineering capabilities from IT Conduit Sdn Bhd across enterprise messaging buses, API gateways, private LLM systems, and 24/7 managed cloud operations.',
  path: '/services/',
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-slate-800 bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Service Catalog"
            title="Production Infrastructure & Conduit Engineering"
            description="Every engagement is delivered with Infrastructure-as-Code, automated observability, and explicit SLA targets."
            dark
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {SERVICE_PILLARS.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-500 hover:text-emerald-300"
              >
                {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
        {SERVICE_PILLARS.map((service, index) => {
          const template =
            INQUIRY_TEMPLATES.find((t) => t.id === service.id) ?? INQUIRY_TEMPLATES[0];
          return (
            <article
              key={service.id}
              id={service.slug}
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <ServiceIcon type={service.icon} />
                  </span>
                  <div>
                    <span className="font-mono text-xs font-semibold text-emerald-700">
                      PILLAR 0{index + 1} · {service.metricsBadge}
                    </span>
                    <h2 className="mt-1 text-2xl font-bold text-slate-900">{service.title}</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>
                  </div>
                </div>
                <MailtoButton
                  label={`Scope ${service.shortTitle}`}
                  subject={template.subject}
                  body={template.body}
                />
              </div>

              <div className="mt-6 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Engineering Deliverables
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Business &amp; Operational Outcomes
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {service.outcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="border-t border-slate-200 bg-slate-100/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ConduitArchitectureSvg />
        </div>
      </section>
    </>
  );
}
