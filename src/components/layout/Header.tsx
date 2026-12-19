'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { NAV_LINKS } from '@/data/navigation';
import { INQUIRY_TEMPLATES } from '@/lib/mailto';
import { MailtoButton } from '@/components/ui/MailtoButton';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const primaryInquiry = INQUIRY_TEMPLATES[0];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/40 bg-emerald-500/15 font-mono text-sm font-bold text-emerald-300">
            {siteConfig.shortMark}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-white sm:text-base">
              {siteConfig.legalName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
              Messaging · API · Private LLM
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const currentPath = pathname?.replace(/\/+$/, '') || '/';
            const active = currentPath === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'text-white underline decoration-emerald-400 underline-offset-8'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <MailtoButton
            label="Request Proposal"
            subject={primaryInquiry.subject}
            body={primaryInquiry.body}
            className="px-4 py-2 text-xs"
          />
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-900 hover:text-white md:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <MailtoButton
                label="Request Proposal"
                subject={primaryInquiry.subject}
                body={primaryInquiry.body}
                className="w-full"
              />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
