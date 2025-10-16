import type { Metadata } from 'next';
import { Providers } from '@/components/Providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Skr.AI - AI Search',
  description: 'AI-powered search powered by FLock.io',
  keywords: 'AI search, FLock.io, artificial intelligence, search tools, machine learning',
  authors: [{ name: 'Skr.AI Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#007AFF',
  openGraph: {
    title: 'Skr.AI - AI Search',
    description: 'AI-powered search powered by FLock.io',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skr.AI - AI Search',
    description: 'AI-powered search powered by FLock.io',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Skr.AI" />
      </head>
      <body className="font-sans">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
