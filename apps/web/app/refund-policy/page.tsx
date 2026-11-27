import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { THEZAR_BRAND } from '@/lib/brand';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy | THEZAR Events',
  description: 'Official refund policy for Cake Thiruvila registration fees by THEZAR Events.',
};

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
              PAYMENT &amp; REFUNDS
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold">Refund Policy</h1>
            <p className="text-sm text-[#F8F5EF]/80">Version v1.0-2026 • Cake Thiruvila (₹100 Registration Fee)</p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <Breadcrumbs items={[{ label: 'Refund Policy' }]} />

          <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/35 space-y-6 text-sm sm:text-base text-[#57534E] leading-relaxed">
            <div className="p-3.5 rounded bg-[#F8F5EF] border border-[#D4A33D]/40 text-xs text-[#65000B]">
              <strong>Policy Review Notice:</strong> Specific refund eligibility windows and
              processing timelines below are provisional until formally approved by THEZAR
              management.
            </div>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">1. Registration Fee</h2>
              <p>
                The registration fee for Cake Thiruvila is ₹100.00 (INR).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">
                2. Failed or Duplicate Payments
              </h2>
              <p>
                If your bank or UPI account was debited during a failed or duplicate transaction
                where registration was not confirmed, please check your Payment History in your
                dashboard first and contact our helpdesk with your transaction reference. Verified
                duplicate debits are reconciled with the payment gateway.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">
                3. Event Cancellation or Rescheduling
              </h2>
              <p>
                In the event Cake Thiruvila is cancelled by THEZAR, official refund instructions will
                be communicated to all confirmed participants through email, SMS and the
                participant dashboard.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-[#65000B]">4. Refund Support</h2>
              <p>
                For payment reconciliation or refund queries, contact{' '}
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
