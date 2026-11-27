import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ScrollRevealProvider } from '@/components/ScrollRevealProvider';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { ConversionHookBanner } from '@/components/ConversionHookBanner';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#65000B',
};

export const metadata: Metadata = {
  title: 'THEZAR Events | Cake Thiruvila – Celebrate the Art of Baking',
  description:
    'Discover Cake Thiruvila by THEZAR, a celebration of baking, creativity and cake artistry. Explore the event and register online for ₹100.',
  keywords: [
    'THEZAR',
    'THEZAR Events',
    'Cake Thiruvila',
    'கேக் திருவிழா',
    'Cake Competition',
    'Cake Artistry',
    'Baking Festival Tamil Nadu',
  ],
  authors: [{ name: 'THEZAR Events' }],
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'THEZAR Events | Cake Thiruvila – Celebrate the Art of Baking',
    description:
      'Discover Cake Thiruvila by THEZAR, a celebration of baking, creativity and cake artistry. Register online for ₹100.',
    siteName: 'THEZAR Events',
    locale: 'en_IN',
    type: 'website',
    images: ['/images/cake-thiruvila/hero-cake.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'THEZAR Events | Cake Thiruvila',
    description:
      'Discover Cake Thiruvila by THEZAR, a celebration of baking, creativity and cake artistry. Register online for ₹100.',
    images: ['/images/cake-thiruvila/hero-cake.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="w-full max-w-full">
      <body className="min-h-screen flex flex-col antialiased bg-[#F8F5EF] text-[#292929] w-full max-w-full">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ScrollRevealProvider>{children}</ScrollRevealProvider>
        <ConversionHookBanner />
        <ScrollToTopButton />
      </body>
    </html>
  );
}
