import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ScrollRevealProvider } from '@/components/ScrollRevealProvider';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: 'THEZAR – The Stage Is Yours | Multi-District Talent Competition Platform',
  description:
    'Discovering the extraordinary talents of Tamil Nadu across all 38 districts. From Tirunelveli cooking pilot to the Chennai Grand Finale.',
  keywords: [
    'Thezar',
    'Tamil Nadu Talent Competition',
    'Tirunelveli Cooking Competition',
    'Tamil Nadu Dance',
    'Tamil Nadu Singing',
    'Chennai Grand Finale',
    'thezarevents.com',
  ],
  authors: [{ name: 'THEZAR Events' }],
  metadataBase: new URL('https://thezarevents.com'),
  openGraph: {
    title: 'THEZAR – The Stage Is Yours',
    description: 'Tamil Nadu’s Premier Multi-District Talent Competition Platform.',
    url: 'https://thezarevents.com',
    siteName: 'THEZAR',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="w-full max-w-full overflow-x-hidden">
      <body className="min-h-screen flex flex-col antialiased bg-thezar-cream text-thezar-navy w-full max-w-full overflow-x-clip">
        <ScrollRevealProvider>{children}</ScrollRevealProvider>
      </body>
    </html>
  );
}
