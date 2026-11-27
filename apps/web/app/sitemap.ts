import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://thezar.vercel.app';
  const publicRoutes = [
    '',
    '/about',
    '/events',
    '/events/cake-thiruvila',
    '/categories',
    '/categories/classic-cake-baking',
    '/categories/creative-theme-cakes',
    '/categories/cake-decoration-artistry',
    '/categories/innovative-specialty-cakes',
    '/schedule',
    '/rules',
    '/gallery',
    '/faq',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/refund-policy',
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/events/cake-thiruvila' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : route === '/events/cake-thiruvila' ? 0.9 : 0.7,
  }));
}
