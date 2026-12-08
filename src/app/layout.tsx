import type { Metadata, Viewport } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import { ComplaintsProvider } from '@/context/ComplaintsContext';
import './globals.css';

/**
 * Root layout — sets up fonts (Noto Sans + Noto Sans Devanagari),
 * metadata, PWA manifest, and wraps everything in the LanguageProvider.
 */

export const metadata: Metadata = {
  title: 'Jan Awaaz Bihar — Your Voice. Your Locality. Your Right.',
  description:
    'Report and track civic problems in your area. Your complaint reaches the right officer, and you can follow every step until resolution.',
  keywords: [
    'Jan Awaaz', 'Bihar', 'complaint', 'grievance', 'panchayat', 'civic',
    'gram panchayat', 'nagar nikay', 'MGNREGA', 'Jal Jeevan',
  ],
  manifest: '/manifest.json',
  openGraph: {
    title: 'Jan Awaaz Bihar',
    description: 'Report and track civic problems in Bihar.',
    type: 'website',
    locale: 'en_IN',
    alternateLocale: 'hi_IN',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2E7D32',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" suppressHydrationWarning>
      <head>
        {/* Google Fonts — Noto Sans (Latin + Devanagari), swap for fast paint */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-earth-50 text-earth-700 font-sans antialiased">
        <LanguageProvider>
          <ComplaintsProvider>
            {children}
          </ComplaintsProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

