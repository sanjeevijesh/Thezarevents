'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, CheckCircle2, ChevronRight, X } from 'lucide-react';

export function PrivacyConsentModal() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Check if user already accepted privacy policy
    const accepted = localStorage.getItem('thezar_privacy_accepted');
    if (!accepted) {
      // Delay slightly (after initial load) to present gracefully
      const timer = setTimeout(() => {
        setShow(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('thezar_privacy_accepted', 'true');
    setShow(false);
  };

  const handleEssentialOnly = () => {
    localStorage.setItem('thezar_privacy_accepted', 'essential');
    setShow(false);
  };

  if (!show) return null;

  return (
    <aside
      aria-label="Privacy and Cookie Consent"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9990] w-[calc(100vw-2rem)] sm:w-[380px] max-w-full animate-in slide-in-from-bottom-5 duration-300 pointer-events-auto"
    >
      <div className="relative bg-gradient-to-b from-[#1C0308]/98 via-[#25040C]/98 to-[#130105]/98 text-white rounded-2xl sm:rounded-3xl p-5 border border-amber-400/50 shadow-2xl shadow-black/90 backdrop-blur-md space-y-3.5">
        
        {/* Top Header Badge & Close */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl gold-gradient flex items-center justify-center text-[#200206] shadow-gold-glow flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-amber-400">
                  LEGAL &amp; COMPLIANCE
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <h3 className="text-sm font-serif font-black text-white leading-tight">
                Privacy Policy Permission
              </h3>
            </div>
          </div>

          <button
            onClick={handleEssentialOnly}
            className="p-1 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer"
            title="Dismiss with essential cookies only"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Concise Description */}
        <p className="text-xs text-gray-300 leading-relaxed font-sans">
          Welcome to <strong>THEZAR 2026</strong>. We process essential data to ensure verified contestant authentication, digital QR passes, and transparent jury scoring.
        </p>

        {/* Links */}
        <div className="flex items-center gap-3 text-xs text-amber-300 pt-0.5">
          <Link
            href="/privacy-policy"
            target="_blank"
            className="hover:underline font-bold flex items-center gap-1"
          >
            <span>Read Privacy Policy</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
          <span className="text-gray-600">•</span>
          <Link
            href="/terms-and-conditions"
            target="_blank"
            className="hover:underline text-gray-400 hover:text-white text-[11px]"
          >
            Terms of Participation
          </Link>
        </div>

        {/* Action Buttons in a Compact Row */}
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={handleAccept}
            className="flex-1 py-2.5 px-3.5 rounded-full gold-gradient text-[#200206] font-black text-xs uppercase tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>I Accept &amp; Continue</span>
          </button>

          <button
            onClick={handleEssentialOnly}
            className="py-2.5 px-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-gray-300 hover:text-white transition-all cursor-pointer whitespace-nowrap"
          >
            Essential Only
          </button>
        </div>

      </div>
    </aside>
  );
}

