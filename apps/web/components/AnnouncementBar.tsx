'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { CAKE_THIRUVILA_CONFIG, THEZAR_BRAND } from '@/lib/brand';

interface AnnouncementBarProps {
  text?: string | null;
}

export function AnnouncementBar({ text }: AnnouncementBarProps) {
  const announcement = text || CAKE_THIRUVILA_CONFIG.announcementDefault;

  return (
    <div className="bg-[#470007] text-[#F8F5EF] border-b border-[#D4A33D]/30 text-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
        <Link
          href="/events/cake-thiruvila"
          className="flex items-center gap-2 font-medium text-center sm:text-left hover:text-[#D4A33D] transition-colors"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4A33D] shrink-0" />
          <span>{announcement}</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#D4A33D] shrink-0 hidden sm:inline" />
        </Link>

        <div className="flex items-center gap-4 text-[11px] text-[#F8F5EF]/85 shrink-0">
          <a
            href={THEZAR_BRAND.contact.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-[#D4A33D] transition-colors"
          >
            <Phone className="w-3 h-3 text-[#D4A33D]" />
            <span>{THEZAR_BRAND.contact.phoneDisplay}</span>
          </a>
          <span className="text-[#D4A33D]/40">|</span>
          <a
            href={THEZAR_BRAND.contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#D4A33D] transition-colors"
          >
            <MessageCircle className="w-3 h-3 text-[#D4A33D]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
