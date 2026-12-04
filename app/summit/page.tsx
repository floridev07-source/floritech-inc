import type { Metadata } from 'next';
import Link from 'next/link';
import { Summit, SummitDestinations } from '../community';
import { SITE_NAME, SITE_TITLE, SITE_URL, SUMMIT_2032, SUMMIT_DESTINATIONS } from '../seo-data';
import { buildBreadcrumbJsonLd, JsonLdScript, SubpageShell } from '../subpage-shell';

export const metadata: Metadata = {
  title: 'Floritech Summit 2032 — Cotonou, Benin & Africa',
  description:
    'Inaugural Floritech Summit from July 7 to July 10, 2032 at Sofitel Cotonou Marina Hotel & Spa in Benin, with planned African editions in Togo, Côte d’Ivoire, Senegal, DR Congo, Ethiopia, South Africa and Egypt.',
  alternates: {
    canonical: '/summit',
  },
  openGraph: {
    title: `Floritech Summit 2032 — Cotonou, Benin | ${SITE_NAME}`,
    description:
      'Wednesday, July 7 – Saturday, July 10, 2032 at Sofitel Cotonou Marina Hotel & Spa, Cotonou, Benin.',
    url: `${SITE_URL}/summit`,
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Floritech Summit 2032 — Cotonou, Benin | ${SITE_NAME}`,
    description:
      'First Floritech Summit in Benin (07–10 July 2032) and planned editions across Africa.',
    images: ['/twitter-image'],
  },
  other: {
    'geo.region': 'BJ',
    'geo.placename': 'Cotonou, Benin',
  },
};

export default function SummitPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd('Floritech Summit', '/summit'),
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/summit#webpage`,
        url: `${SITE_URL}/summit`,
        name: `Floritech Summit 2032 — Cotonou, Benin | ${SITE_NAME}`,
        description: SUMMIT_2032.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#summit-2032` },
      },
      {
        '@type': 'Event',
        '@id': `${SITE_URL}/#summit-2032`,
        name: SUMMIT_2032.name,
        description: SUMMIT_2032.description,
        startDate: SUMMIT_2032.startDate,
        endDate: SUMMIT_2032.endDate,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: {
          '@type': 'Place',
          name: SUMMIT_2032.venue,
          address: {
            '@type': 'PostalAddress',
            addressLocality: SUMMIT_2032.city,
            addressCountry: SUMMIT_2032.countryCode,
          },
        },
        organizer: { '@id': `${SITE_URL}/#organization` },
        url: `${SITE_URL}/summit`,
      },
      {
        '@type': 'ItemList',
        name: 'Floritech Summit Planned Destinations Across Africa',
        numberOfItems: SUMMIT_DESTINATIONS.length,
        itemListElement: SUMMIT_DESTINATIONS.map(([, name], index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name,
        })),
      },
    ],
  };

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <SubpageShell
        currentPath="/summit"
        pageName="Floritech Summit"
        eyebrow="06 — FLORITECH SUMMIT · COTONOU, BENIN"
        title="One continent."
        accent="What comes next."
        lead="Our first Floritech Summit begins in Cotonou, Benin from July 7 to July 10, 2032 at Sofitel Cotonou Marina Hotel & Spa — a continental meeting point for the people shaping the future of technology."
      >
        <Summit />
        <SummitDestinations />
        <section className="section-pad" aria-labelledby="summit-cta-heading">
          <div className="section-label">
            <span>SUMMIT INQUIRIES</span>
            <span>INVITATIONS COMING SOON</span>
          </div>
          <h2 id="summit-cta-heading">
            Join the <em>conversation.</em>
          </h2>
          <div className="subpage-actions">
            <Link className="community-link" href="/contact">
              Contact the Summit team <span>↗</span>
            </Link>
            <Link className="community-link" href="/partners">
              View our partners <span>↗</span>
            </Link>
          </div>
        </section>
      </SubpageShell>
    </>
  );
}
