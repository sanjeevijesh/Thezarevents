import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-thezar-gold bg-thezar-charcoal px-3 py-1 rounded-full border border-thezar-gold/30">
            Terms of Participation
          </span>
          <h1 className="text-3xl font-extrabold text-thezar-navy">Terms & Conditions</h1>
          <p className="text-xs text-gray-500">Last updated: February 2026</p>
        </div>

        <div className="bg-white rounded-2xl shadow-card-elevated border border-gray-100 p-8 space-y-6 text-sm text-gray-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-thezar-navy">1. Agreement to Official Rules</h2>
            <p className="text-xs text-gray-600">
              By submitting an application for THEZAR, the contestant agrees to abide unconditionally by the competition
              regulations, evaluation rubrics, and the decisions of the jury and Result Approver.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-thezar-navy">2. Contestant Code & Non-Transferability</h2>
            <p className="text-xs text-gray-600">
              The assigned contestant ID (e.g. THZ-2026-TVL-00001) and digital QR pass are strictly personal and
              non-transferable. Attempting to impersonate a registered participant results in permanent disqualification.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-thezar-navy">3. Grand Prize Terms</h2>
            <p className="text-xs text-gray-600">
              The residential house grand prize is subject to final verification of candidate eligibility, non-violation
              of competition integrity, regulatory clear-titles, and official documentation executed by Thezar organizers.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

