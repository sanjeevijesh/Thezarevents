import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShieldAlert, CheckCircle2, FileText } from 'lucide-react';

export default function RulesPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-thezar-gold bg-thezar-charcoal px-3 py-1 rounded-full border border-thezar-gold/30">
            Official Regulations
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-thezar-navy">
            Competition Rulebook & Code of Conduct
          </h1>
          <p className="text-sm text-gray-500">
            Please review the official competition governance guidelines for all 38 districts of Tamil Nadu.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-card-elevated border border-gray-100 p-8 space-y-8 text-sm text-gray-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-thezar-navy flex items-center gap-2">
              <FileText className="w-5 h-5 text-thezar-gold" />
              1. General Eligibility & Residency
            </h2>
            <ul className="space-y-2 list-disc list-inside text-gray-600">
              <li>Participation is open to genuine residents of the 38 administrative districts of Tamil Nadu.</li>
              <li>Aadhaar card or recognized government address proof is required during registration verification.</li>
              <li>Minors (below 18 years) must provide guardian consent and emergency contact information.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-thezar-navy flex items-center gap-2">
              <FileText className="w-5 h-5 text-thezar-gold" />
              2. Independent Judging & Score Immutability
            </h2>
            <ul className="space-y-2 list-disc list-inside text-gray-600">
              <li>Judges score independently using sealed digital scorecards.</li>
              <li>Once submitted by a judge, scorecards are cryptographically locked and cannot be edited.</li>
              <li>Official rankings become final only after review and sign-off by the authorized Result Approver.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-thezar-navy flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-thezar-gold" />
              3. Grand Prize & Award Terms
            </h2>
            <p className="text-gray-600">
              The grand prize of a residential house is awarded exclusively to the overall statewide champion crowned
              at the Chennai Grand Finale. Prize handover, statutory tax deductions, and property documentation are
              subject to regulatory compliance and the official prize deed executed by Thezar management.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

