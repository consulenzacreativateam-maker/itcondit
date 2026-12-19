import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { NAV_LINKS, SERVICE_LINKS } from '@/data/navigation';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-emerald-400/40 bg-emerald-500/15 font-mono text-xs font-bold text-emerald-300">
                {siteConfig.shortMark}
              </span>
              <span className="text-base font-semibold text-white">{siteConfig.legalName}</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {siteConfig.description}
            </p>
            <div className="mt-5 space-y-1 text-sm">
              <p>
                <span className="text-slate-500">General Inquiries: </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-emerald-300 hover:text-emerald-200"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <span className="text-slate-500">Technical Support: </span>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="font-medium text-emerald-300 hover:text-emerald-200"
                >
                  {siteConfig.supportEmail}
                </a>
              </p>
              <p className="text-slate-400">Operations: {siteConfig.operatingMode}</p>
              <p className="text-slate-400">Office: {siteConfig.registeredAddress}</p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-300 hover:text-white">
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-300 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-300 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-emerald-300 hover:text-emerald-200"
                >
                  Engineering Desk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p className="font-mono">itconduitsdnbhd.com</p>
        </div>
      </div>
    </footer>
  );
}
