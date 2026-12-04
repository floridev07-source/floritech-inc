import type { Metadata } from 'next';
import Link from 'next/link';
import { Partners, partnerLogos } from '../community';
import { PARTNERS, SITE_NAME, SITE_TITLE, SITE_URL } from '../seo-data';
import { buildBreadcrumbJsonLd, JsonLdScript, SubpageShell } from '../subpage-shell';

export const metadata: Metadata = {
  title: 'Our Partners & Ecosystem',
  description:
    'Explore the 13 partners in the Floritech Inc. universe: LBASSUR, ACAB, Chariow, Spotify, Eranove, Wave, Flutterwave, MStudio, Itoju, Cookinito, Floritech Foundation, Memoria, and Force-Citoyenne.',
  alternates: {
    canonical: '/partners',
  },
  openGraph: {
    title: `Our Partners & Ecosystem | ${SITE_NAME}`,
    description:
      'Progress is a shared pursuit. Discover the 13 partners in the Floritech Inc. universe.',
    url: `${SITE_URL}/partners`,
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Our Partners & Ecosystem | ${SITE_NAME}`,
    description: 'Progress is a shared pursuit — the 13 partners in the Floritech Inc. universe.',
    images: ['/twitter-image'],
  },
};

export default function PartnersPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd('Partners', '/partners'),
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/partners#webpage`,
        url: `${SITE_URL}/partners`,
        name: `Our Partners & Ecosystem | ${SITE_NAME}`,
        description: 'The 13 partners connected to the Floritech Inc. universe.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'ItemList',
        name: 'Floritech Inc. Partners',
        numberOfItems: PARTNERS.length,
        itemListElement: PARTNERS.map((name, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Organization',
            name,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <SubpageShell
        currentPath="/partners"
        pageName="Partners"
        eyebrow="05 — OUR PARTNERS · SHARED AMBITION"
        title="Progress is a"
        accent="shared pursuit."
        lead="Thirteen organizations and initiatives featured across the Floritech Inc. ecosystem, spanning financial infrastructure, energy, media, insurance, technology ventures, and community impact."
      >
        <Partners />
        <section className="section-pad" aria-labelledby="partner-directory-heading">
          <div className="section-label">
            <span>ECOSYSTEM DIRECTORY</span>
            <span>13 PARTNERS</span>
          </div>
          <h2 id="partner-directory-heading">
            Partners in our <em>universe.</em>
          </h2>
          <ul className="partner-grid">
            {PARTNERS.map((name) => {
              const logo = partnerLogos[name];
              return (
                <li key={name}>
                  {logo ? (
                    <img
                      className={`partner-logo ${logo.treatment ? `partner-logo--${logo.treatment}` : ''}`}
                      src={`/partners/${logo.file}`}
                      alt={name}
                      width={190}
                      height={70}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span>{name}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="subpage-actions">
            <Link className="community-link" href="/contact">
              Discuss a partnership <span>↗</span>
            </Link>
            <Link className="community-link" href="/summit">
              Floritech Summit 2032 <span>↗</span>
            </Link>
          </div>
        </section>
      </SubpageShell>
    </>
  );
}
