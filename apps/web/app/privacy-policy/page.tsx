import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { THEZAR_BRAND } from '@/lib/brand';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | THEZAR Events',
  description: 'Participant data protection and privacy policy for THEZAR Events and Cake Thiruvila.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
              LEGAL &amp; PRIVACY
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold">Privacy Policy</h1>
            <p className="text-sm text-[#F8F5EF]/80">Version v1.0-2026 • Effective for Cake Thiruvila</p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

          <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/35 space-y-6 text-sm sm:text-base text-[#57534E] leading-relaxed">
            <div className="p-3.5 rounded bg-[#F8F5EF] border border-[#D4A33D]/40 text-xs text-[#65000B]">
              <strong>Policy Review Notice:</strong> This policy text is structured for THEZAR Events
              (Cake Thiruvila) and should be reviewed by legal/company leadership prior to live
              production launch.
            </div>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">
                1. Information We Collect
              </h2>
              <p>
                When you register for Cake Thiruvila or other THEZAR events, we collect only the
                information necessary to manage your participation: your full name, mobile number,
                email address, district, city, category selection, and optional guardian details
                where applicable.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">2. How We Use Your Data</h2>
              <p>
                Your data is used to verify your account, process your ₹100.00 registration fee via
                our payment gateway partner, issue your Digital QR Event Pass, communicate event
                announcements, and verify attendance at the venue.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">3. Payment &amp; Account Security</h2>
              <p>
                We never store raw debit card, credit card, or UPI credentials on THEZAR servers.
                Payments are processed through PCI-compliant payment gateway infrastructure. Your
                Digital Event Pass QR code contains an opaque verification token rather than raw
                personal contact details.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">4. Contact Information</h2>
              <p>
                For privacy inquiries or data access requests, contact{' '}
                <a href={THEZAR_BRAND.contact.emailHref} className="text-[#65000B] underline">
                  {THEZAR_BRAND.contact.email}
                </a>{' '}
                or call {THEZAR_BRAND.contact.phoneDisplay}.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
