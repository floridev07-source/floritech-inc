import type { MetadataRoute } from 'next';
import { SITE_URL } from './seo-data';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date('2026-12-04T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${SITE_URL}/opengraph-image`],
    },
  ];
}
