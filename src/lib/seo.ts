import type { Metadata } from 'next';
import { siteConfig, type SiteConfig } from '@/config/site';

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${siteConfig.domain}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      siteName: siteConfig.legalName,
      title: `${title} | ${siteConfig.legalName}`,
      description,
    },
  };
}

export function buildOrganizationJsonLd(config: SiteConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: config.legalName,
    alternateName: config.name,
    url: config.domain,
    email: config.email,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        email: config.email,
        contactType: 'sales',
      },
      {
        '@type': 'ContactPoint',
        email: config.supportEmail,
        contactType: 'technical support',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1-23-5, Menara Bangkok Bank, Berjaya Central Park, No. 105, Jalan Ampang',
      postalCode: '50450',
      addressLocality: 'Kuala Lumpur',
      addressCountry: 'MY',
    },
    areaServed: 'APAC and Global',
    description: config.description,
  };
}
