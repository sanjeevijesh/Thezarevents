'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Sparkles, X } from 'lucide-react';
import { CAKE_THIRUVILA_CONFIG } from '@/lib/brand';

const EXCLUDED_PREFIXES = [
  '/login',
  '/signup',
  '/verify-otp',
  '/contestant/register',
  '/payment',
  '/registration-success',
  '/dashboard',
  '/admin',
];

export function ConversionHookBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const isExcluded = EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  useEffect(() => {
    if (isExcluded || dismissed) {
      setVisible(false);
      return;
    }

    if (typeof window !== 'undefined' && sessionStorage.getItem('thezar_hook_dismissed') === '1') {
      setDismissed(true);
      return;
    }

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 300 && scrollTop / docHeight > 0.42) {
        setVisible(true);
      }
    };

    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 4) {
        setVisible(true);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isExcluded, dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setVisible(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('thezar_hook_dismissed', '1');
    }
  };

  if (isExcluded || !visible || dismissed) return null;

  return (
    <aside
      aria-label="Cake Thiruvila Registration Prompt"
      className="hidden lg:block fixed bottom-6 left-6 z-40 w-80 bg-[#65000B] text-[#F8F5EF] rounded-xl border-2 border-[#D4A33D] shadow-editorial-lg p-5 animate-[heroFadeUp_0.45s_cubic-bezier(0.16,1,0.3,1)_forwards] no-print"
    >
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss registration prompt"
        className="absolute top-3 right-3 p-1.5 rounded-full text-[#F8F5EF]/70 hover:text-[#D4A33D] hover:bg-[#7D0C18] cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="space-y-3 pr-4">
        <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A33D]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Kovilpatti • Registrations Open</span>
        </p>
        <h3 className="font-heading text-lg font-bold leading-snug text-[#F8F5EF]">
          Your Stage at {CAKE_THIRUVILA_CONFIG.name} Awaits
        </h3>
        <p className="text-xs text-[#F8F5EF]/85 leading-relaxed">
          Showcase your baking talent &amp; receive your official Digital Event Pass for just{' '}
          <strong className="text-[#D4A33D]">{CAKE_THIRUVILA_CONFIG.feeDisplay}</strong>.
        </p>
        <Link
          href="/contestant/register"
          className="btn-royal-shimmer w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-xs font-semibold border border-[#D4A33D]/50"
        >
          <span>Register Now • {CAKE_THIRUVILA_CONFIG.feeDisplay}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </aside>
  );
}
