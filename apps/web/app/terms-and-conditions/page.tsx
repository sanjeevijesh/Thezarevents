import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { THEZAR_BRAND } from '@/lib/brand';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions | THEZAR Events',
  description: 'Official participation terms and conditions for THEZAR Events and Cake Thiruvila.',
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
              LEGAL &amp; GOVERNANCE
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold">Terms and Conditions</h1>
            <p className="text-sm text-[#F8F5EF]/80">Version v1.0-2026 • Cake Thiruvila</p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <Breadcrumbs items={[{ label: 'Terms and Conditions' }]} />

          <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/35 space-y-6 text-sm sm:text-base text-[#57534E] leading-relaxed">
            <div className="p-3.5 rounded bg-[#F8F5EF] border border-[#D4A33D]/40 text-xs text-[#65000B]">
              <strong>Policy Review Notice:</strong> Draft terms for Cake Thiruvila pending final
              company sign-off prior to live payment launch.
            </div>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">1. Registration Fee</h2>
              <p>
                The official registration fee for Cake Thiruvila is ₹100.00 (INR). This is a
                one-time event registration fee, not an advance payment or instalment.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">2. Registration Conditions</h2>
              <p>
                Registration is confirmed only upon verified payment of the ₹100 registration fee
                and subject to applicable event eligibility requirements and official guidelines.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">3. Participant Responsibilities</h2>
              <p>
                Participants agree to provide accurate registration information, follow food safety
                and allergen disclosure requirements, and maintain respectful conduct at the event.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">4. Contact</h2>
              <p>
                Questions regarding these terms may be sent to{' '}
                <a href={THEZAR_BRAND.contact.emailHref} className="text-[#65000B] underline">
                  {THEZAR_BRAND.contact.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
