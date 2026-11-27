import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="flex-1 bg-[#F8F5EF] text-[#292929] flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-lg w-full text-center space-y-5 bg-white p-8 sm:p-12 rounded-xl border border-[#D4A33D]/45 shadow-editorial">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9E741E]">
            404 • PAGE NOT FOUND
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#65000B]">
            Looks Like You&apos;ve Taken a Different Route.
          </h1>
          <p className="text-sm sm:text-base text-[#57534E]">
            The page you&apos;re looking for may have moved. Let&apos;s get you back to THEZAR.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold transition-colors min-h-[44px]"
            >
              <span>Back to Home</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
