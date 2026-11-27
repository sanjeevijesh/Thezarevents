'use client';

import React from 'react';
import Link from 'next/link';
import { Printer, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';

const RULE_SECTIONS = [
  {
    id: 'registration',
    title: '1. Registration Guidelines',
    body: 'All participants must complete online registration through the official THEZAR portal and pay the ₹100.00 registration fee. Each participant receives a unique Registration ID (e.g., THZ-CT-000001) and a Digital Event Pass upon confirmation.',
  },
  {
    id: 'eligibility',
    title: '2. Eligibility',
    body: 'Participation is open to bakers, home bakers, culinary students and cake enthusiasts in accordance with officially approved event eligibility guidelines. Minors, where permitted, must provide guardian details and consent.',
  },
  {
    id: 'competition',
    title: '3. Competition Requirements',
    body: 'Participants must register under an applicable category and present an original creation crafted for Cake Thiruvila. Commercial store-bought cakes presented as original work are not permitted.',
  },
  {
    id: 'preparation',
    title: '4. Cake Preparation',
    body: 'Cakes must be cleanly finished and transport-safe for exhibition display. Any non-edible structural supports (dowels, cake boards, wires) must be clearly declared.',
  },
  {
    id: 'hygiene',
    title: '5. Hygiene and Food Safety',
    body: 'All ingredients must be fresh, food-grade and prepared under hygienic kitchen conditions. Perishable fillings requiring temperature control must be handled safely.',
  },
  {
    id: 'allergens',
    title: '6. Ingredient and Allergen Disclosure',
    body: 'Every participant must submit or display a complete ingredient and allergen card listing nuts, dairy, eggs, gluten, soy or food colourings used.',
  },
  {
    id: 'reporting',
    title: '7. Event-Day Reporting Instructions',
    body: 'Participants must present their Digital QR Event Pass at the registration desk during the designated check-in window.',
  },
  {
    id: 'judging',
    title: '8. Judging Criteria',
    body: 'Entries are evaluated on flavour & balance, technique & texture, creativity & visual presentation, and hygiene.',
  },
  {
    id: 'conduct',
    title: '9. Participant Conduct',
    body: 'Participants are expected to uphold respectful, supportive conduct toward fellow bakers, judges, staff and visitors.',
  },
  {
    id: 'disqualification',
    title: '10. Disqualification Rules',
    body: 'Providing false registration details, failing to disclose allergens, unsafe food handling, or disruptive behaviour may result in disqualification.',
  },
  {
    id: 'announcements',
    title: '11. Important Announcements',
    body: 'Official updates, schedule adjustments and venue instructions will be published on the Cake Thiruvila event page and Participant Dashboard.',
  },
];

export default function RulesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-14 sm:py-20 no-print">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
              RULES AND GUIDELINES
            </p>
            <h1
              className="font-serif font-bold leading-tight"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
            >
              Create with Passion. Participate with Integrity.
            </h1>
            <p className="text-base sm:text-lg text-[#F8F5EF]/85 max-w-2xl mx-auto">
              To ensure a respectful and well-organized experience for every participant, please
              read the official event guidelines before completing your registration.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 no-print">
            <Breadcrumbs
              items={[
                { label: 'Events', href: '/events' },
                { label: 'Rules and Guidelines' },
              ]}
            />
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#57534E]">Last updated: November 2026</span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white border border-[#65000B]/30 text-xs font-semibold text-[#65000B] hover:bg-[#F2ECE1] cursor-pointer min-h-[40px]"
              >
                <Printer className="w-4 h-4" />
                <span>Print Guidelines</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Section Navigation */}
            <aside className="lg:col-span-4 lg:sticky lg:top-32 bg-white rounded-xl p-5 border border-[#D4A33D]/35 space-y-2 no-print">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E741E] pb-2 border-b border-[#D4A33D]/20">
                Rule Sections
              </p>
              <nav className="space-y-1">
                {RULE_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block px-3 py-2 rounded text-sm text-[#292929] hover:bg-[#F8F5EF] hover:text-[#65000B] transition-colors"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Rules Content */}
            <div className="lg:col-span-8 space-y-5">
              <div className="p-4 rounded-lg bg-white border border-[#D4A33D]/45 text-xs sm:text-sm text-[#57534E]">
                <strong className="text-[#65000B]">Editorial Note:</strong> Provisional rules are
                subject to final company approval before event day.
              </div>

              {RULE_SECTIONS.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="bg-white rounded-xl p-6 border border-[#D4A33D]/35 space-y-2 scroll-mt-28"
                >
                  <h2 className="font-serif text-xl font-bold text-[#65000B]">{sec.title}</h2>
                  <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">{sec.body}</p>
                </section>
              ))}

              <div className="pt-4 no-print">
                <Link
                  href="/contestant/register"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <span>Proceed to Registration • ₹100</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
