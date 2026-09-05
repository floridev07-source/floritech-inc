import type { Metadata, Viewport } from 'next';
import './globals.css';
import './immersive.css';
export const metadata: Metadata = { title: 'Floritech Inc. — A living technology universe', description: 'Intelligence at the core. A vision connecting energy, health, software and education. Discover the Floritech universe. Launching July 7, 2030.', metadataBase: new URL('https://floritech-inc.com'), openGraph: { title: 'Floritech Inc. — We engineer what comes next.', description: 'A living technology universe. 07.07.2030.', type: 'website' } };
export const viewport: Viewport = { themeColor: '#050505' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }

import './community.css';
