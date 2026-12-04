import type { MetadataRoute } from 'next';
import { SITE_DESCRIPTION, SITE_NAME } from './seo-data';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Promote the Best of Technology Innovation`,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#050505',
    lang: 'en',
    categories: ['technology', 'innovation', 'artificial intelligence', 'education'],
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
