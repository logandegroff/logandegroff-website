import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Logan De Groff | Portfolio & Life Dashboard',
  description: 'Personal portfolio and life tracking dashboard for Logan De Groff - Eagle Scout, tech professional, and lifelong learner.',
  keywords: ['Logan De Groff', 'Portfolio', 'Resume', 'Sacramento', 'Nextiva'],
  authors: [{ name: 'Logan De Groff' }],
  openGraph: {
    title: 'Logan De Groff',
    description: 'Personal portfolio and life tracking dashboard',
    url: 'https://logandegroff.com',
    siteName: 'Logan De Groff',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}

