import {
  CONTACT_EMAIL,
  FAQ_ITEMS,
  GOOGLE_BUSINESS_URL,
  PARTNERS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_TITLE,
  SITE_URL,
  SUMMIT_2032,
  SUMMIT_DESTINATIONS,
  WORLDS,
} from './seo-data';

export default function StructuredData() {
  const facebookUrl = process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim();
  const googleBusinessUrl = process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL?.trim() || GOOGLE_BUSINESS_URL;
  const sameAs = [googleBusinessUrl, facebookUrl].filter((value): value is string => Boolean(value));

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness'],
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: ['Floritech', 'floritech-inc'],
        url: SITE_URL,
        slogan: SITE_TAGLINE,
        description: SITE_DESCRIPTION,
        email: CONTACT_EMAIL,
        sameAs,
        hasMap: googleBusinessUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/floritech-logo.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE_URL}/opengraph-image`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: SUMMIT_2032.city,
          addressCountry: SUMMIT_2032.countryCode,
        },
        areaServed: [
          ...SUMMIT_DESTINATIONS.map(([, name]) => ({
            '@type': 'Place',
            name,
          })),
          { '@type': 'Place', name: 'Worldwide' },
        ],
        knowsAbout: [
          'Information Technology',
          'IT Solutions',
          'Informatique',
          'Software Engineering',
          'Software Development',
          'Logiciel',
          'Artificial Intelligence',
          'Machine Learning',
          'Data Engineering',
          'Renewable Energy',
          'Smart Energy',
          'Digital Health',
          'Connected Care',
          'Software Infrastructure',
          'Web and Mobile Engineering',
          'Technology Education',
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'general inquiries, partnerships, projects, summit, press & media',
            email: CONTACT_EMAIL,
            url: `${SITE_URL}/#contact`,
            availableLanguage: ['English', 'French'],
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: 'Floritech',
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        mainEntity: { '@id': `${SITE_URL}/#worlds` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
        },
        mentions: PARTNERS.map((partner) => ({
          '@type': 'Organization',
          name: partner,
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#worlds`,
        name: 'The Five Worlds of Floritech Inc.',
        description:
          'Five interconnected domains uniting Floritech Inc.’s technological vision: Intelligence, Energy, Health, Software, and Floritech Academy.',
        numberOfItems: WORLDS.length,
        itemListElement: WORLDS.map((world, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: world.name,
          description: `${world.tag} — ${world.line} ${world.text}`,
          url: `${SITE_URL}/#universe`,
        })),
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
        url: `${SITE_URL}/#summit`,
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, '\\u003c'),
      }}
    />
  );
}
