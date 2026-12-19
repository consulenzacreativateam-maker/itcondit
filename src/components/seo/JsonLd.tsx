import { siteConfig } from '@/config/site';
import { buildOrganizationJsonLd } from '@/lib/seo';

export function JsonLd() {
  const organization = buildOrganizationJsonLd(siteConfig);
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.legalName,
    url: siteConfig.domain,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
