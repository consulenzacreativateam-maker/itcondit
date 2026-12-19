'use client';

import { useState } from 'react';
import { buildMailtoHref } from '@/lib/mailto';

const TRACKS = [
  'Enterprise Messaging & Event Conduits',
  'API Gateways & Systems Integration',
  'Private LLM & Enterprise AI Infrastructure',
  'Managed Cloud & 24/7 IT Operations',
];

export function ContactProposalForm() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [track, setTrack] = useState(TRACKS[0]);
  const [timeline, setTimeline] = useState('Within 30 days');
  const [notes, setNotes] = useState('');

  const subject = `[Proposal Request] ${track}${company ? ` — ${company}` : ''}`;
  const body = [
    'Hello IT Conduit Sdn Bhd Team,',
    '',
    `Name: ${name || 'Not specified'}`,
    `Company: ${company || 'Not specified'}`,
    `Primary Track: ${track}`,
    `Target Timeline: ${timeline}`,
    '',
    'Technical Context & Requirements:',
    notes || 'Please share availability for an architecture scoping call.',
  ].join('\n');

  const mailtoHref = buildMailtoHref(subject, body);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <h3 className="text-lg font-bold text-slate-900">Compose Architecture Brief</h3>
      <p className="mt-1 text-sm text-slate-600">
        Fill in your project parameters below to open a pre-structured email directly to our engineering desk.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="brief-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Your Name
          </label>
          <input
            id="brief-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ahmad Razak"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="brief-company" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Company / Organization
          </label>
          <input
            id="brief-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company Sdn Bhd"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="brief-track" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Service Track
          </label>
          <select
            id="brief-track"
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
          >
            {TRACKS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="brief-timeline" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Target Timeline
          </label>
          <select
            id="brief-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
          >
            <option value="Immediate / Urgent">Immediate / Urgent</option>
            <option value="Within 30 days">Within 30 days</option>
            <option value="Next Quarter">Next Quarter</option>
            <option value="Exploratory Scoping">Exploratory Scoping</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="brief-notes" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Scope &amp; Volume Notes
        </label>
        <textarea
          id="brief-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Briefly describe your messaging volume, API endpoints, or private LLM data residency needs..."
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <a
          href={mailtoHref}
          className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500"
        >
          Open Draft in Email Client
        </a>
        <span className="font-mono text-xs text-slate-500">
          Direct to info@itconduitsdnbhd.com
        </span>
      </div>
    </div>
  );
}
