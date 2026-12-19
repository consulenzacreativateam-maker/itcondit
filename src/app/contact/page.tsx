import { buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { INQUIRY_TEMPLATES } from '@/lib/mailto';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MailtoButton } from '@/components/ui/MailtoButton';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { ContactProposalForm } from '@/components/ui/ContactProposalForm';

export const metadata = buildPageMetadata({
  title: 'Contact & Engineering Desk',
  description:
    'Contact IT Conduit Sdn Bhd at info@itconduitsdnbhd.com for enterprise messaging, API gateway, private LLM, and managed IT proposals.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-slate-800 bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Contact Desk"
            title="Start an Engineering Engagement"
            description="Reach our Kuala Lumpur architecture team directly for scoping, SLA reviews, or managed IT onboarding."
            dark
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Direct Corporate Contact
              </h2>
              <p className="mt-3 text-lg font-bold text-slate-900">{siteConfig.legalName}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {siteConfig.registeredAddress}
              </p>
              <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Inquiries
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-mono text-sm font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-600"
                    >
                      {siteConfig.email}
                    </a>
                    <CopyEmailButton />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Support
                  </span>
                  <a
                    href={`mailto:${siteConfig.supportEmail}`}
                    className="font-mono text-sm font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-600"
                  >
                    {siteConfig.supportEmail}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                Quick-Select Inquiry Templates
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Launch a pre-filled email tailored to your service track:
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                {INQUIRY_TEMPLATES.map((tpl) => (
                  <MailtoButton
                    key={tpl.id}
                    label={tpl.label}
                    subject={tpl.subject}
                    body={tpl.body}
                    variant="secondary"
                    className="w-full justify-between border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-500 hover:bg-emerald-50/40"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactProposalForm />
          </div>
        </div>
      </section>
    </>
  );
}
