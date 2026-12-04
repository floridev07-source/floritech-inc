import type { Metadata, Viewport } from 'next';
import './globals.css';
import './immersive.css';
import './community.css';
import './subpages.css';
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_TITLE, SITE_URL } from './seo-data';

const facebookAppId = process.env.NEXT_PUBLIC_FACEBOOK_APP_ID?.trim();
const metaDomainVerification = process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION?.trim();
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'technology',
  keywords: [
    'Floritech Inc.',
    'Floritech',
    'Promote the Best of Technology Innovation',
    'IT',
    'Information Technology',
    'Informatique',
    'IT Solutions',
    'Software',
    'Logiciel',
    'Développement logiciel',
    'Software Engineering',
    'Software Infrastructure',
    'Artificial Intelligence',
    'Machine Learning',
    'Smart Energy',
    'Renewable Energy',
    'Digital Health',
    'Connected Care',
    'Floritech Academy',
    'Technology Education',
    'Floritech Summit',
    'Cotonou',
    'Benin',
    'Africa Tech Innovation',
  ],
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
    types: {
      'text/markdown': '/llms.txt',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description:
      'IT, software engineering (logiciel), artificial intelligence, clean energy, digital health and education in one connected technology universe. Launching July 7, 2030 · Floritech Summit Benin, July 2032.',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_US',
    alternateLocale: ['fr_FR'],
    emails: [CONTACT_EMAIL],
    countryName: 'Benin',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description:
      'IT, software, intelligence, energy, health and education in one connected technology universe. Launching 07.07.2030.',
  },
  ...(facebookAppId ? { facebook: { appId: facebookAppId } } : {}),
  ...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
  other: {
    'geo.region': 'BJ',
    'geo.placename': 'Cotonou, Benin',
    'DC.title': SITE_TITLE,
    'DC.subject': SITE_TAGLINE,
    ...(metaDomainVerification
      ? { 'facebook-domain-verification': metaDomainVerification }
      : {}),
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
