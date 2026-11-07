import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getDomainBranding } from '@/src/utils/domainBranding';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers();
  const host = h.get('x-forwarded-host') || h.get('host') || null;
  const branding = getDomainBranding(host);
  const baseUrl = `https://${branding.domain}`;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
