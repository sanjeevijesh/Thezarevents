import React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { getStore } from '@/lib/server/store';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Competition Categories | Cake Thiruvila – THEZAR Events',
  description:
    'Explore Cake Thiruvila competition categories and find the category that best represents your baking creativity and passion.',
};

export default function CategoriesPage() {
  const store = getStore();
  const categories = store.categories
    .filter((c) => c.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
              CAKE THIRUVILA CATEGORIES
            </p>
            <h1
              className="font-serif font-bold leading-tight"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
            >
              Your Creativity. Your Signature.
            </h1>
            <p className="text-base sm:text-lg text-[#F8F5EF]/85 max-w-2xl mx-auto">
              Explore the different expressions of cake artistry and find the perfect category to
              showcase your talent.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <Breadcrumbs items={[{ label: 'Categories' }]} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((cat) => (
              <article
                key={cat.id}
                className="bg-white rounded-xl border border-[#D4A33D]/35 overflow-hidden shadow-editorial flex flex-col"
              >
                <div className="h-64 bg-[#470007] overflow-hidden">
                  <img
                    src={cat.imageUrl || '/images/cake-thiruvila/cake-showcase.jpg'}
                    alt={cat.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-serif text-2xl font-bold text-[#65000B]">{cat.name}</h2>
                      {cat.isDraft && (
                        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-[#F8F5EF] border border-[#D4A33D]/40 text-[#9E741E]">
                          Draft
                        </span>
                      )}
                    </div>
                    {cat.tamilName && (
                      <p className="font-tamil text-sm font-medium text-[#9E741E]">
                        {cat.tamilName}
                      </p>
                    )}
                    <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                      {cat.description}
                    </p>
                    {cat.eligibility && (
                      <p className="text-xs text-[#57534E]">
                        <strong className="text-[#292929]">Eligibility:</strong> {cat.eligibility}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#D4A33D]/20">
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#65000B] text-sm font-semibold text-[#65000B] hover:bg-[#65000B] hover:text-[#F8F5EF] transition-colors min-h-[44px]"
                    >
                      <span>View Details</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                    {cat.registrationOpen && (
                      <Link
                        href={`/contestant/register?category=${cat.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold transition-colors min-h-[44px]"
                      >
                        <span>Register Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
