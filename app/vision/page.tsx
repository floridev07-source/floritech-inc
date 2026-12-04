import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FAQ_ITEMS,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_TITLE,
  SITE_URL,
  TRANSFORMATION_STAGES,
} from '../seo-data';
import { buildBreadcrumbJsonLd, JsonLdScript, SubpageShell } from '../subpage-shell';

export const metadata: Metadata = {
  title: 'Our Vision & Philosophy',
  description:
    'Discover the philosophy of Floritech Inc.: uniting artificial intelligence, clean energy, digital health, software systems and education ahead of the July 7, 2030 launch.',
  alternates: {
    canonical: '/vision',
  },
  openGraph: {
    title: `Our Vision & Philosophy | ${SITE_NAME}`,
    description:
      'Different worlds, one connected vision. From Idea to Intelligence — launching July 7, 2030.',
    url: `${SITE_URL}/vision`,
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Our Vision & Philosophy | ${SITE_NAME}`,
    description:
      'Different worlds, one connected vision. From Idea to Intelligence — launching 07.07.2030.',
    images: ['/twitter-image'],
  },
};

export default function VisionPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd('Vision', '/vision'),
      {
        '@type': 'AboutPage',
        '@id': `${SITE_URL}/vision#webpage`,
        url: `${SITE_URL}/vision`,
        name: `Our Vision & Philosophy | ${SITE_NAME}`,
        description:
          'Floritech Inc. connects intelligence, energy, health, software, and education into a smarter, greener, and more human future.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'ItemList',
        name: 'From Idea to Intelligence — Transformation Sequence',
        numberOfItems: TRANSFORMATION_STAGES.length,
        itemListElement: TRANSFORMATION_STAGES.map((stage, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: stage.label,
          description: stage.phrase,
        })),
      },
    ],
  };

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <SubpageShell
        currentPath="/vision"
        pageName="Vision"
        eyebrow={`01 — OUR PHILOSOPHY · ${SITE_TAGLINE}`}
        title="Different worlds. One"
        accent="connected vision."
        lead="We believe the most meaningful progress happens where disciplines meet. Intelligence, energy, health, software and education — connected by a single ambition to build a smarter, greener and more human future."
      >
        <section className="section-pad" aria-labelledby="transformation-heading">
          <div className="section-label">
            <span>THE PROCESS OF BECOMING</span>
            <span>01 — 05</span>
          </div>
          <h2 id="transformation-heading">
            Transforming ideas into <em>intelligence.</em>
          </h2>
          <div className="subpage-grid subpage-grid--three">
            {TRANSFORMATION_STAGES.map((stage, index) => (
              <article className="subpage-card" key={stage.label}>
                <span className="eyebrow">0{index + 1} / STAGE</span>
                <h3>
                  {stage.label}
                  <span className="blue-period">.</span>
                </h3>
                <p>{stage.phrase}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="future section-pad" aria-labelledby="launch-heading">
          <div className="section-label">
            <span>THE NEXT CHAPTER</span>
            <span>
              <i className="status-dot" /> IN THE MAKING
            </span>
          </div>
          <h2 id="launch-heading">
            The future is not predicted.
            <br />
            It is <em>engineered.</em>
          </h2>
          <div className="launch-row">
            <div>
              <span className="eyebrow">OUR NEXT ERA BEGINS (UTC+1, BENIN)</span>
              <p className="launch-date">
                <time dateTime="2030-07-07">07.07.2030</time>
              </p>
            </div>
            <div className="subpage-actions">
              <Link className="community-link" href="/universe">
                Explore the five worlds <span>↗</span>
              </Link>
              <Link className="community-link" href="/summit">
                Floritech Summit 2032 <span>↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad" aria-labelledby="vision-faq-heading">
          <div className="section-label">
            <span>QUESTIONS &amp; CLARITY</span>
            <span>AEO / KEY ANSWERS</span>
          </div>
          <h2 id="vision-faq-heading">
            About our <em>ambition.</em>
          </h2>
          <div className="subpage-faq">
            {FAQ_ITEMS.slice(0, 4).map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </SubpageShell>
    </>
  );
}
