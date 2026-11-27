import React from 'react';
import Link from 'next/link';
import { ArrowRight, Compass, HeartHandshake, ShieldCheck, Sparkles, Award } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { THEZAR_BRAND } from '@/lib/brand';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About THEZAR | Celebrating Talent. Creating Opportunities.',
  description:
    'THEZAR is a platform dedicated to celebrating talent, creativity, culture and passion through meaningful events and experiences.',
};

export default function AboutPage() {
  const coreValues = [
    {
      icon: Sparkles,
      title: 'Creativity',
      desc: 'Encouraging original expression, artistic imagination and craftsmanship across every discipline.',
    },
    {
      icon: Compass,
      title: 'Opportunity',
      desc: 'Creating accessible, welcoming stages where emerging and established talent can shine.',
    },
    {
      icon: HeartHandshake,
      title: 'Community',
      desc: 'Bringing people together through shared passion, mutual respect and cultural connection.',
    },
    {
      icon: ShieldCheck,
      title: 'Integrity',
      desc: 'Operating with transparency, fair guidelines, and respect for every participant.',
    },
    {
      icon: Award,
      title: 'Excellence',
      desc: 'Upholding thoughtful organization, refined quality and memorable event experiences.',
    },
  ];

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        {/* Hero */}
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#D4A33D] bg-[#F8F5EF] mx-auto shadow-lg">
              <img
                src={THEZAR_BRAND.logo}
                alt={THEZAR_BRAND.logoAlt}
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4A33D]">
              THE STORY BEHIND THEZAR
            </p>
            <h1
              className="font-serif font-bold text-[#F8F5EF] leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.75rem)' }}
            >
              Celebrating Talent. Creating Opportunities.
            </h1>
            <p className="font-tamil text-lg sm:text-xl text-[#D4A33D]">
              திறமைகளைக் கொண்டாடும் ஓர் அரங்கம்.
            </p>
          </div>
        </section>

        {/* Breadcrumbs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
        </div>

        {/* Intro & Vision/Mission */}
        <section className="py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="bg-white rounded-xl p-7 sm:p-10 border border-[#D4A33D]/35 shadow-editorial space-y-5">
              <p className="text-lg sm:text-xl font-serif text-[#65000B] leading-relaxed">
                THEZAR is a platform dedicated to celebrating talent, creativity, culture and
                passion. We believe that every individual deserves an opportunity to showcase their
                abilities and be recognized for their dedication.
              </p>
              <p className="text-base text-[#57534E] leading-relaxed">
                Through engaging events and meaningful experiences, THEZAR aims to bring communities
                together, encourage emerging talent and create memorable moments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-7 border border-[#D4A33D]/35 shadow-editorial space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E741E]">
                  OUR VISION
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#65000B]">Vision</h2>
                <p className="text-base text-[#292929]/85 leading-relaxed">
                  To build an inspiring platform where talent is celebrated, creativity is encouraged
                  and opportunities are accessible.
                </p>
              </div>

              <div className="bg-white rounded-xl p-7 border border-[#D4A33D]/35 shadow-editorial space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E741E]">
                  OUR MISSION
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#65000B]">Mission</h2>
                <p className="text-base text-[#292929]/85 leading-relaxed">
                  To organize meaningful events that discover talent, strengthen communities and
                  provide individuals with opportunities to express their unique abilities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-14 sm:py-16 bg-white border-y border-[#D4A33D]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E741E]">
                WHAT GUIDES US
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#65000B]">
                Core Values
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {coreValues.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="p-6 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/35 space-y-3"
                  >
                    <Icon className="w-6 h-6 text-[#65000B]" />
                    <h3 className="font-serif text-xl font-bold text-[#65000B]">{val.title}</h3>
                    <p className="text-sm text-[#57534E] leading-relaxed">{val.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Event Section */}
        <section className="py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#65000B] text-[#F8F5EF] rounded-xl p-8 sm:p-12 border border-[#D4A33D]/50 text-center space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A33D]">
                FEATURED EVENT
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                Cake Thiruvila (கேக் திருவிழா)
              </h2>
              <p className="text-base sm:text-lg text-[#F8F5EF]/85 max-w-2xl mx-auto leading-relaxed">
                Cake Thiruvila reflects our commitment to celebrating creativity through the art of
                baking.
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-[#D4A33D] pt-1">
                THEZAR | Where Talent Meets Opportunity.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <Link
                  href="/events/cake-thiruvila"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold border border-[#D4A33D]/40 transition-colors min-h-[44px]"
                >
                  <span>Explore Cake Thiruvila</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#D4A33D]/60 text-[#F8F5EF] hover:bg-[#7D0C18] text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <span>Contact THEZAR</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
