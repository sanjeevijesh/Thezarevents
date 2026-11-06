'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollRevealProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Check if browser supports IntersectionObserver
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    // On mobile devices (< 768px), keep scrolling 100% native with zero observer lag
    if (window.innerWidth < 768) return;

    // Small delay to allow Next.js hydration
    const timer = setTimeout(() => {
      const targets = document.querySelectorAll<HTMLElement>(
        'section, main > div, .reveal-target'
      );

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.05,
          rootMargin: '60px 0px 0px 0px',
        }
      );

      targets.forEach((el) => {
        if (!el.classList.contains('reveal-visible')) {
          el.classList.add('reveal-init');
          observer.observe(el);
        }
      });

      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
