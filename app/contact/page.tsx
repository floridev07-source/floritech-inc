import type { Metadata } from 'next';
import { Contact } from '../community';
import { CONTACT_EMAIL, SITE_NAME, SITE_TITLE, SITE_URL } from '../seo-data';
import { buildBreadcrumbJsonLd, JsonLdScript, SubpageShell } from '../subpage-shell';

export const metadata: Metadata = {
  title: 'Contact Floritech Inc.',
  description:
    'Contact Floritech Inc. at hello@floritech-inc.com for general enquiries, partnerships, technology projects, Floritech Summit 2032, or press and media.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: `Contact Floritech Inc. | ${SITE_NAME}`,
    description:
      'A project, a partnership, or a question about Floritech Summit 2032. Reach us at hello@floritech-inc.com.',
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact Floritech Inc. | ${SITE_NAME}`,
    description:
      'Connect with Floritech Inc. for partnerships, projects, Floritech Summit 2032, or press & media.',
    images: ['/twitter-image'],
  },
};

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd('Contact', '/contact'),
      {
        '@type': 'ContactPage',
        '@id': `${SITE_URL}/contact#webpage`,
        url: `${SITE_URL}/contact`,
        name: `Contact Floritech Inc. | ${SITE_NAME}`,
        description:
          'Official contact page for Floritech Inc. inquiries, partnerships, projects, Floritech Summit, and press & media.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: SITE_NAME,
          email: CONTACT_EMAIL,
          url: SITE_URL,
        },
      },
    ],
  };

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <SubpageShell
        currentPath="/contact"
        pageName="Contact"
        eyebrow="07 — LET’S CONNECT"
        title="A conversation"
        accent="starts here."
        lead={`Reach the Floritech Inc. team directly at ${CONTACT_EMAIL} or use the secure inquiry form below for partnerships, projects, Floritech Summit 2032, or press and media.`}
      >
        <Contact />
      </SubpageShell>
    </>
  );
}
