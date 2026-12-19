'use client';

import { useState } from 'react';
import { siteConfig } from '@/config/site';

export function CopyEmailButton({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-emerald-500 hover:text-emerald-700 ${className}`}
    >
      <span>{copied ? 'Copied!' : 'Copy Email'}</span>
    </button>
  );
}
