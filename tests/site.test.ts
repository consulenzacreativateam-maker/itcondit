import { describe, it, expect } from 'vitest';
import { siteConfig } from '@/config/site';
import { buildMailtoHref } from '@/lib/mailto';
import { SERVICE_PILLARS } from '@/data/services';
import { CASE_STUDIES } from '@/data/case-studies';

describe('IT Conduit site configuration and data', () => {
  it('configures the itconduitsdnbhd.com domain and corporate email', () => {
    expect(siteConfig.domain).toBe('https://itconduitsdnbhd.com');
    expect(siteConfig.email).toBe('info@itconduitsdnbhd.com');
    expect(siteConfig.supportEmail).toBe('support@itconduitsdnbhd.com');
    expect(siteConfig.registeredAddress).toContain('Menara Bangkok Bank');
    expect(siteConfig.legalName).toBe('IT Conduit Sdn Bhd');
  });

  it('builds a properly encoded mailto link', () => {
    const href = buildMailtoHref('API Inquiry', 'Hello Team');
    expect(href).toBe('mailto:info@itconduitsdnbhd.com?subject=API%20Inquiry&body=Hello%20Team');
  });

  it('includes messaging, api, llm, and managed IT service pillars', () => {
    const ids = SERVICE_PILLARS.map((s) => s.id);
    expect(ids).toEqual(['messaging', 'api-gateways', 'llm-systems', 'managed-it']);
    expect(CASE_STUDIES.length).toBeGreaterThanOrEqual(3);
  });
});
