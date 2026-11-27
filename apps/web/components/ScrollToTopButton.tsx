'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { THEZAR_BRAND } from '@/lib/brand';

export function ScrollToTopButton() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-8 sm:right-8 z-40 flex flex-col items-center gap-3 no-print">
      {/* WhatsApp Support Button (always above Scroll to Top) */}
      <a
        href={THEZAR_BRAND.contact.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with THEZAR on WhatsApp"
        title="Chat on WhatsApp"
        className="group relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#15803D] hover:bg-[#166534] text-white border-2 border-[#D4A33D] shadow-editorial-lg transition-transform duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        type="button"
        aria-label="Back to Top"
        title="Scroll to Top"
        className={`group relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#65000B] hover:bg-[#470007] text-[#D4A33D] border-2 border-[#D4A33D] shadow-editorial-lg transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none h-0 overflow-hidden border-0'
        }`}
      >
        <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform stroke-[2.5]" />
      </button>
    </div>
  );
}
