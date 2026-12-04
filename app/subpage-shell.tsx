import Link from 'next/link';
import type { ReactNode } from 'react';
import { Wordmark } from './brand';
import { CONTACT_EMAIL, SITE_URL } from './seo-data';

export const SUBPAGE_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/vision', label: 'Vision' },
  { href: '/universe', label: 'Universe' },
  { href: '/summit', label: 'Summit' },
  { href: '/partners', label: 'Partners' },
  { href: '/contact', label: 'Contact' },
] as const;

export function buildBreadcrumbJsonLd(pageName: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageName,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export function SubpageShell({
  currentPath,
  eyebrow,
  title,
  accent,
  lead,
  pageName,
  children,
}: {
  currentPath: string;
  eyebrow: string;
  title: string;
  accent?: string;
  lead: string;
  pageName: string;
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="header">
        <Link href="/" className="wordmark" aria-label="Floritech Inc. home">
          <Wordmark />
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/universe" aria-current={currentPath === '/universe' ? 'page' : undefined}>
            Our universe <span>↗</span>
          </Link>
          <Link href="/vision" aria-current={currentPath === '/vision' ? 'page' : undefined}>
            The vision
          </Link>
          <Link href="/summit" aria-current={currentPath === '/summit' ? 'page' : undefined}>
            Summit
          </Link>
          <Link href="/partners" aria-current={currentPath === '/partners' ? 'page' : undefined}>
            Partners
          </Link>
          <Link
            href="/contact"
            className="nav-contact"
            aria-current={currentPath === '/contact' ? 'page' : undefined}
          >
            Let’s connect <span>↗</span>
          </Link>
        </nav>
      </header>

      <main id="main-content" className="subpage-main">
        <section className="subpage-hero section-pad">
          <nav className="subpage-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{pageName}</span>
          </nav>
          <span className="eyebrow">
            <i className="status-dot" /> {eyebrow}
          </span>
          <h1>
            {title}
            {accent ? (
              <>
                {' '}
                <em>{accent}</em>
              </>
            ) : null}
          </h1>
          <p className="subpage-lead">{lead}</p>
        </section>
        {children}
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <Link href="/" className="wordmark" aria-label="Floritech Inc. home">
            <Wordmark />
          </Link>
          <nav className="footer-links" aria-label="Site pages">
            {SUBPAGE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={currentPath === item.href ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Floritech Inc. — Promote the Best of Technology Innovation</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL} ↗</a>
          <Link href="/">Back to main experience ↑</Link>
        </div>
      </footer>
    </>
  );
}
