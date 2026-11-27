'use client';

import React from 'react';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#292929] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl border border-[#D4A33D]/45 shadow-editorial text-center space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B50918]">
          SYSTEM NOTICE
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Something Went Wrong
        </h1>
        <p className="text-sm text-[#57534E]">
          We encountered an unexpected issue loading this page. Please try again or return home.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#65000B] text-[#F8F5EF] text-sm font-semibold cursor-pointer min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 rounded-md border border-[#65000B]/30 text-[#65000B] text-sm font-semibold min-h-[44px]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
