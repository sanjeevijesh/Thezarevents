import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ClipboardList, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { getStore } from '@/lib/server/store';

export const dynamic = 'force-dynamic';

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = getStore();
  const category = store.categories.find((c) => c.slug === slug && c.isPublished);

  if (!category) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
                  CAKE THIRUVILA CATEGORY
                </span>
                {category.isDraft && (
                  <span className="text-[11px] px-2.5 py-0.5 rounded bg-[#470007] border border-[#D4A33D]/50 text-[#D4A33D]">
                    Draft Content
                  </span>
                )}
              </div>
              <h1
                className="font-serif font-bold leading-tight"
                style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
              >
                {category.name}
              </h1>
              {category.tamilName && (
                <p className="font-tamil text-lg text-[#D4A33D] font-medium">
                  {category.tamilName}
                </p>
              )}
              <p className="text-base sm:text-lg text-[#F8F5EF]/85 leading-relaxed max-w-2xl">
                {category.description}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border-2 border-[#D4A33D]/60 shadow-editorial-lg">
                <img
                  src={category.imageUrl || '/images/cake-thiruvila/cake-showcase.jpg'}
                  alt={category.name}
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <Breadcrumbs
            items={[
              { label: 'Categories', href: '/categories' },
              { label: category.name },
            ]}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/35 space-y-3">
              <h2 className="font-serif text-xl font-bold text-[#65000B] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#D4A33D]" />
                <span>Eligibility</span>
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {category.eligibility || 'Subject to officially approved event eligibility guidelines.'}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/35 space-y-3">
              <h2 className="font-serif text-xl font-bold text-[#65000B] flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-[#D4A33D]" />
                <span>Participation Instructions</span>
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {category.participationInstructions}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/35 space-y-3">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">
                Preparation Requirements
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {category.preparationRequirements}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/35 space-y-3">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">Judging Criteria</h2>
              <ul className="space-y-2 text-sm sm:text-base text-[#292929]">
                {category.judgingCriteria.map((criterion, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#65000B] shrink-0" />
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {category.rules && (
            <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/35 space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">Category Rules</h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {category.rules}
              </p>
            </div>
          )}

          <div className="bg-[#65000B] text-[#F8F5EF] rounded-xl p-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-xl font-bold">Ready to participate in {category.name}?</h3>
              <p className="text-sm text-[#F8F5EF]/80">Registration fee: ₹100.00</p>
            </div>
            <Link
              href={`/contestant/register?category=${category.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold border border-[#D4A33D]/40 transition-colors min-h-[44px]"
            >
              <span>Register Now • ₹100</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
