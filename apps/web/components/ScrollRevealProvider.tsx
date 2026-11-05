'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollRevealProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Check if browser supports IntersectionObserver
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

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
              // Optional: unobserve once revealed for performance
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      targets.forEach((el) => {
        // Only add reveal-init if not already visible/observed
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

