'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CAKE_THIRUVILA_CONFIG } from '@/lib/brand';

interface StickyMobileRegistrationBarProps {
  registrationOpen?: boolean;
}

export function StickyMobileRegistrationBar({
  registrationOpen = true,
}: StickyMobileRegistrationBarProps) {
  if (!registrationOpen) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#65000B] text-[#F8F5EF] border-t border-[#D4A33D]/50 px-4 py-3 shadow-2xl no-print"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
        <div className="min-w-0">
          <p className="font-serif text-sm font-bold text-[#F8F5EF] truncate">
            {CAKE_THIRUVILA_CONFIG.name} • Kovilpatti
          </p>
          <p className="text-xs text-[#D4A33D] font-medium">
            Registration Fee: {CAKE_THIRUVILA_CONFIG.feeDisplay}
          </p>
        </div>

        <Link
          href="/contestant/register"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-xs font-semibold border border-[#D4A33D]/40 shrink-0 min-h-[44px]"
        >
          <span>Register Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
