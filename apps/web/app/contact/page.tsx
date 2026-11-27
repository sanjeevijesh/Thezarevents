'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { THEZAR_BRAND } from '@/lib/brand';

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    registrationCode: '',
    category: 'Cake Thiruvila Enquiry',
    subject: '',
    message: '',
    consentAccepted: true,
    website: '', // Honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Could not submit your enquiry. Please check your details.');
      } else {
        setSuccessMsg(data.message);
        setForm({
          fullName: '',
          phone: '',
          email: '',
          registrationCode: '',
          category: 'Cake Thiruvila Enquiry',
          subject: '',
          message: '',
          consentAccepted: true,
          website: '',
        });
      }
    } catch {
      setError('Network error while submitting your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
              CONTACT THEZAR
            </p>
            <h1
              className="font-serif font-bold leading-tight"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
            >
              We&apos;re Here to Help You
            </h1>
            <p className="text-base sm:text-lg text-[#F8F5EF]/85 max-w-2xl mx-auto">
              Have questions about Cake Thiruvila, registration, payments or participation? Connect
              with the THEZAR team for assistance.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/40 shadow-editorial space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#65000B]">Send Your Enquiry</h2>
                <p className="text-sm text-[#57534E] mt-1">
                  Submit your question below and our support team will respond.
                </p>
              </div>

              {successMsg && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 flex items-start gap-3 text-sm"
                >
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#292929]">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/50 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#292929]">
                      Mobile Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/50 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#292929]">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/50 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-regid" className="block text-xs font-semibold text-[#292929]">
                      Registration ID (Optional)
                    </label>
                    <input
                      id="contact-regid"
                      type="text"
                      placeholder="e.g. THZ-CT-000001"
                      value={form.registrationCode}
                      onChange={(e) => setForm({ ...form, registrationCode: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/50 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-cat" className="block text-xs font-semibold text-[#292929]">
                      Enquiry Category *
                    </label>
                    <select
                      id="contact-cat"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/50 text-sm"
                    >
                      <option value="Cake Thiruvila Enquiry">Cake Thiruvila Enquiry</option>
                      <option value="Registration Support">Registration Support</option>
                      <option value="Payment & Receipt">Payment &amp; Receipt</option>
                      <option value="Digital Event Pass">Digital Event Pass</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#292929]">
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/50 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#292929]">
                    Message *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/50 text-sm"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#57534E] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={form.consentAccepted}
                    onChange={(e) => setForm({ ...form, consentAccepted: e.target.checked })}
                    className="mt-0.5 accent-[#65000B]"
                  />
                  <span>
                    I consent to THEZAR processing my contact details to respond to this enquiry in
                    accordance with the Privacy Policy.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold transition-colors min-h-[44px] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending...' : 'Send Your Enquiry'}</span>
                </button>
              </form>
            </div>

            {/* Official Company Contact Card */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/40 shadow-editorial space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E741E]">
                    OFFICIAL CONTACT
                  </p>
                  <h2 className="font-serif text-2xl font-bold text-[#65000B] mt-1">
                    {THEZAR_BRAND.contact.officeLabel}
                  </h2>
                  <p className="text-xs text-[#57534E] mt-1">
                    Note: This is THEZAR&apos;s organizational office, separate from the Cake
                    Thiruvila event venue.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <a
                    href={THEZAR_BRAND.contact.phoneHref}
                    className="flex items-center gap-3.5 p-3.5 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/30 hover:border-[#65000B] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#65000B] shrink-0" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                        Official Telephone
                      </span>
                      <span className="font-semibold text-[#292929]">
                        {THEZAR_BRAND.contact.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={THEZAR_BRAND.contact.emailHref}
                    className="flex items-center gap-3.5 p-3.5 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/30 hover:border-[#65000B] transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#65000B] shrink-0" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                        Official Email
                      </span>
                      <span className="font-semibold text-[#292929] break-all">
                        {THEZAR_BRAND.contact.email}
                      </span>
                    </div>
                  </a>

                  <a
                    href={THEZAR_BRAND.contact.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/30 hover:border-[#65000B] transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-[#65000B] shrink-0" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                        WhatsApp Support
                      </span>
                      <span className="font-semibold text-[#292929]">
                        Message on WhatsApp ({THEZAR_BRAND.contact.phoneDisplay})
                      </span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/30">
                    <MapPin className="w-5 h-5 text-[#65000B] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                        Company Office Address
                      </span>
                      <span className="font-semibold text-[#292929]">
                        {THEZAR_BRAND.contact.address}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
