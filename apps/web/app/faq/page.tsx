'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { OFFICIAL_FAQS } from '@/lib/faq-data';

export default function FAQPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'General', 'Registration & Fee', 'Event Details', 'Eligibility', 'Event Pass', 'Payments'];

  const filtered = OFFICIAL_FAQS.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h1
              className="font-serif font-bold leading-tight"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
            >
              Everything You Need to Know
            </h1>
            <p className="text-base sm:text-lg text-[#F8F5EF]/85 max-w-2xl mx-auto">
              Find helpful answers about Cake Thiruvila, registration, payments and participation.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <Breadcrumbs items={[{ label: 'FAQ' }]} />

          <div className="space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#57534E] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions about registration, ₹100 fee, passes..."
                aria-label="Search frequently asked questions"
                className="w-full pl-11 pr-4 py-3 rounded-lg bg-white border border-[#D4A33D]/45 text-sm focus:outline-none focus:border-[#65000B]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors min-h-[38px] cursor-pointer ${
                    category === cat
                      ? 'bg-[#65000B] text-[#F8F5EF] border-[#65000B]'
                      : 'bg-white text-[#292929] border-[#D4A33D]/40 hover:border-[#65000B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center border border-[#D4A33D]/35">
              <p className="font-serif text-lg font-bold text-[#65000B]">
                No matching questions found.
              </p>
            </div>
          ) : (
            <FAQAccordion items={filtered} />
          )}

          <div className="bg-[#65000B] text-[#F8F5EF] rounded-xl p-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl font-bold">Still have questions?</h2>
              <p className="text-sm text-[#F8F5EF]/80">
                Reach out to the THEZAR helpdesk for assistance with your registration or payment.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold border border-[#D4A33D]/40 transition-colors min-h-[44px] shrink-0"
            >
              <span>Contact Support</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
