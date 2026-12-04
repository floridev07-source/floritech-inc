import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, SITE_TITLE, SITE_URL, WORLDS } from '../seo-data';
import { buildBreadcrumbJsonLd, JsonLdScript, SubpageShell } from '../subpage-shell';

export const metadata: Metadata = {
  title: 'Our Universe — Five Connected Worlds',
  description:
    'Explore the five worlds of Floritech Inc.: Intelligence (AI & Data), Energy (Solar & Smart Energy), Health (Digital Health), Software (Web & Infrastructure), and Floritech Academy.',
  alternates: {
    canonical: '/universe',
  },
  openGraph: {
    title: `Our Universe — Five Connected Worlds | ${SITE_NAME}`,
    description:
      'Five interconnected worlds: Intelligence, Energy, Health, Software, and Floritech Academy.',
    url: `${SITE_URL}/universe`,
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Our Universe — Five Connected Worlds | ${SITE_NAME}`,
    description:
      'Intelligence, Energy, Health, Software, and Floritech Academy in one connected technology universe.',
    images: ['/twitter-image'],
  },
};

export default function UniversePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd('Our Universe', '/universe'),
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/universe#webpage`,
        url: `${SITE_URL}/universe`,
        name: `Our Universe — Five Connected Worlds | ${SITE_NAME}`,
        description:
          'Explore Floritech Inc.’s five connected domains: Intelligence, Energy, Health, Software, and Academy.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#worlds` },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#worlds`,
        name: 'The Five Worlds of Floritech Inc.',
        numberOfItems: WORLDS.length,
        itemListElement: WORLDS.map((world, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: world.name,
          description: `${world.tag} — ${world.line} ${world.text}`,
          url: `${SITE_URL}/universe#${world.name.toLowerCase()}`,
        })),
      },
    ],
  };

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <SubpageShell
        currentPath="/universe"
        pageName="Our Universe"
        eyebrow="02 — EXPLORE THE WORLDS"
        title="Five worlds."
        accent="Everything connects."
        lead="Nothing exists in isolation. Intelligence informs energy. Software connects care. Education empowers the people behind it all — different expressions of the idea that technology should move humanity forward."
      >
        <section className="universe section-pad" aria-labelledby="worlds-grid-heading">
          <div className="section-label">
            <span>FIVE INTERDISCIPLINARY PILLARS</span>
            <span>FL / 01 — 05</span>
          </div>
          <h2 id="worlds-grid-heading">
            Our universe<span className="blue-period">.</span>
          </h2>
          <div className="subpage-grid">
            {WORLDS.map((world, index) => (
              <article
                className="subpage-card"
                id={world.name.toLowerCase()}
                key={world.name}
              >
                <span className="eyebrow">
                  0{index + 1} · {world.sub}
                </span>
                <h3>
                  {world.name} — <em>{world.line}</em>
                </h3>
                <small>{world.tag}</small>
                <p>{world.text}</p>
              </article>
            ))}
          </div>
          <div className="subpage-actions">
            <Link className="community-link" href="/vision">
              Read our philosophy <span>↗</span>
            </Link>
            <Link className="community-link" href="/contact">
              Collaborate with Floritech <span>↗</span>
            </Link>
          </div>
        </section>
      </SubpageShell>
    </>
  );
}
