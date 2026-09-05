import type { Metadata, Viewport } from 'next';
import './globals.css';
import './immersive.css';
export const metadata: Metadata = { title: 'Floritech Inc. — Promote the Best of Technology Innovation', description: 'Promote the Best of Technology Innovation. Discover the Floritech universe connecting intelligence, energy, health, software and education.', metadataBase: new URL('https://floritech-inc.com'), openGraph: { title: 'Floritech Inc. — Promote the Best of Technology Innovation', description: 'Intelligence, energy, health, software and education in one connected technology universe.', type: 'website' } };
export const viewport: Viewport = { themeColor: '#050505' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }

import './community.css';
