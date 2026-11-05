import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-thezar-gold bg-thezar-charcoal px-3 py-1 rounded-full border border-thezar-gold/30">
            Legal Compliance
          </span>
          <h1 className="text-3xl font-extrabold text-thezar-navy">Privacy Policy & Data Protection</h1>
          <p className="text-xs text-gray-500">
            Compliant with the Digital Personal Data Protection Act, 2023 (DPDPA) and Digital Personal Data Protection Rules, 2025.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-card-elevated border border-gray-100 p-8 space-y-6 text-sm text-gray-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-thezar-navy">1. Purpose of Data Collection</h2>
            <p className="text-xs text-gray-600">
              THEZAR collects contestant personal details (full name, phone number, date of birth, address, and government
              identity proofs) solely for participant verification, category eligibility, attendance scheduling, and
              notifying contestants of competition results.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-thezar-navy">2. Protection of Sensitive Documents</h2>
            <p className="text-xs text-gray-600">
              Identity documents and audition media are stored in isolated private storage buckets. Access is restricted
              strictly to authorized District Coordinators and Central Administrators via time-limited, encrypted URLs.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-thezar-navy">3. Minor Participants & Guardian Consent</h2>
            <p className="text-xs text-gray-600">
              For contestants under 18 years of age, verified parental/guardian consent is mandatory. Guardian phone
              numbers and relationship verifications are secured in compliance with child data protection mandates.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-thezar-navy">4. Public Disclosure Safeguards</h2>
            <p className="text-xs text-gray-600">
              Public leaderboards and result pages display only contestant names, codes, districts, categories, and approved
              scores. Private contact details, phone numbers, and addresses are strictly concealed from public view.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

