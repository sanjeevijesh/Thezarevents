import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ScrollRevealProvider } from '@/components/ScrollRevealProvider';
import { EventIntroLoader } from '@/components/EventIntroLoader';
import { PrivacyConsentModal } from '@/components/PrivacyConsentModal';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: 'THEZAR 2026 – தமிழ்நாடு சமையல் பெருவிழா | Grand Tamil Nadu Culinary Championship',
  description:
    'Discovering Tamil Nadu’s finest home cooks and traditional culinary masters across all 38 districts. From the Tirunelveli pilot arena to the Chennai Grand Finale for the Luxury Villa & Golden Ladle (தங்கக் கரண்டி).',
  keywords: [
    'Thezar',
    'Tamil Nadu Cooking Competition',
    'தமிழ்நாடு சமையல் போட்டி',
    'Tirunelveli Cooking Competition',
    'பாரம்பரிய சமையல்',
    'Chettinad Samayal',
    'Kongunadu Cooking',
    'Chennai Grand Finale',
    'Thangakkarandi Golden Ladle',
    'thezarevents.com',
  ],
  authors: [{ name: 'THEZAR Culinary Events' }],
  metadataBase: new URL('https://thezarevents.com'),
  openGraph: {
    title: 'THEZAR 2026 – தமிழ்நாடு சமையல் பெருவிழா',
    description: 'Tamil Nadu’s Premier 38-District Cooking Championship & Culinary Festival.',
    url: 'https://thezarevents.com',
    siteName: 'THEZAR சமையல்',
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
    <html lang="en" className="w-full max-w-full">
      <body className="min-h-screen flex flex-col antialiased bg-[#0A0204] text-gray-900 w-full max-w-full">
        <EventIntroLoader />
        <PrivacyConsentModal />
        <ScrollRevealProvider>{children}</ScrollRevealProvider>
        <ScrollToTopButton />
      </body>
    </html>
  );
}
