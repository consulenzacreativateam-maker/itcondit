import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export const dynamic = 'force-static';

const ROUTES = ['/', '/services/', '/case-studies/', '/about/', '/contact/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${siteConfig.domain}${route}`,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : route === '/services/' || route === '/case-studies/' ? 0.9 : 0.7,
  }));
}
