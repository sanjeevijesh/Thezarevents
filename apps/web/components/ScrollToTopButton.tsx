'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Initial check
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
    <div
      className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <button
        onClick={scrollToTop}
        type="button"
        aria-label="Back to Top"
        title="Scroll to Top"
        className="group relative w-11 h-11 sm:w-12 sm:h-12 rounded-full p-0.5 bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 shadow-gold-glow hover:shadow-xl transition-transform duration-300 hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center border border-amber-300/60"
      >
        {/* Inner Core */}
        <div className="w-full h-full rounded-full bg-gradient-to-b from-[#200206] to-[#140103] flex items-center justify-center transition-colors group-hover:bg-[#2A0308]">
          <ArrowUp className="w-5 h-5 text-amber-300 group-hover:text-amber-200 group-hover:-translate-y-0.5 transition-transform stroke-[2.5]" />
        </div>

        {/* Ambient Ring Glow */}
        <span className="absolute -inset-1 rounded-full bg-amber-400/20 blur-sm pointer-events-none group-hover:bg-amber-400/40 transition-colors" />
      </button>
    </div>
  );
}

