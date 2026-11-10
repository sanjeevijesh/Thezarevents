'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Crown,
  HelpCircle,
  Sparkles,
  QrCode,
} from 'lucide-react';
import { TAMIL_NADU_DISTRICTS } from '@thezar/shared';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    districtCode: 'TVL',
    category: 'COOKING',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        districtCode: 'TVL',
        category: 'COOKING',
        subject: '',
        message: '',
      });
    }, 6000);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#0A0204] text-white w-full max-w-full">
        {/* =================================================================== */}
        {/* SECTION 1: ROYAL SECRETARIAT HERO WITH GRAND HALL BG */}
        {/* =================================================================== */}
        <section className="relative pt-20 sm:pt-28 pb-32 sm:pb-40 overflow-hidden bg-[#0A0204] text-white">
          {/* Majestic Royal Secretariat Hall Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/contact-hero.jpg"
              alt="Thezar Royal State Secretariat Central Hall"
              className="w-full h-full object-cover object-center brightness-[0.38] contrast-[1.12]"
            />
            {/* Cinematic Radial & Linear Vignettes */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0204] via-[#0A0204]/60 to-[#0A0204]/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0204]/85 via-transparent to-[#0A0204]/85" />
          </div>

          {/* Ambient Lighting & Royal Mesh Radial Gradients */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-gradient-to-b from-amber-500/25 via-red-900/15 to-transparent rounded-full blur-3xl pointer-events-none z-1" />
          <div className="absolute top-1/4 -right-20 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none z-1" />
          <div className="absolute bottom-10 -left-20 w-96 h-96 bg-red-600/20 rounded-full blur-3xl pointer-events-none z-1" />

          {/* Decorative Golden Corner Accents */}
          <div className="absolute top-6 left-6 w-20 h-20 pointer-events-none opacity-40 hidden sm:block z-1">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full stroke-amber-400">
              <path d="M0 40 L0 0 L40 0" strokeWidth="2" />
              <circle cx="12" cy="12" r="3" fill="#F59E0B" />
            </svg>
          </div>
          <div className="absolute top-6 right-6 w-20 h-20 pointer-events-none opacity-40 hidden sm:block z-1">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full stroke-amber-400">
              <path d="M100 40 L100 0 L60 0" strokeWidth="2" />
              <circle cx="88" cy="12" r="3" fill="#F59E0B" />
            </svg>
          </div>

          <div className="relative z-10 w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 space-y-10">
            {/* Top Pill & Headline */}
            <div className="text-center max-w-4xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-950/70 via-black/60 to-transparent border-l-2 border-amber-400 shadow-sm text-xs sm:text-sm font-serif tracking-[0.2em] uppercase">
                <span className="font-bold text-amber-200">CENTRAL SECRETARIAT</span>
                <span className="text-amber-400/50">•</span>
                <span className="text-gray-200 font-sans text-xs tracking-wider font-semibold">TIRUNELVELI &amp; CHENNAI</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black font-serif tracking-tight text-white leading-tight uppercase">
                CENTRAL SECRETARIAT &amp; <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 font-heading">
                  CONTESTANT HELPDESK
                </span>
              </h1>

              <div className="flex items-center justify-center gap-3 pt-1">
                <div className="h-[1.5px] w-16 bg-gradient-to-r from-transparent to-amber-400" />
                <Crown className="w-4 h-4 text-amber-400" />
                <div className="h-[1.5px] w-16 bg-gradient-to-l from-transparent to-amber-400" />
              </div>

              <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed font-sans">
                Dedicated support for contestant inquiries, coordinator schedules, QR digital pass verification,
                and media inquiries across all 38 districts of Tamil Nadu.
              </p>
            </div>

            {/* 4 Hero Highlight Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto pt-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-amber-400/25 backdrop-blur-md text-center space-y-1 hover:border-amber-400/50 transition-all">
                <div className="text-2xl sm:text-3xl font-black font-serif text-amber-300">24 / 7</div>
                <div className="text-[10px] sm:text-xs font-bold text-gray-300 uppercase tracking-wider">Helpline Active</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-amber-400/25 backdrop-blur-md text-center space-y-1 hover:border-amber-400/50 transition-all">
                <div className="text-2xl sm:text-3xl font-black font-serif text-amber-300">TVL 627001</div>
                <div className="text-[10px] sm:text-xs font-bold text-gray-300 uppercase tracking-wider">Pilot District Secretariat</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-amber-400/25 backdrop-blur-md text-center space-y-1 hover:border-amber-400/50 transition-all">
                <div className="text-2xl sm:text-3xl font-black font-serif text-amber-300">38</div>
                <div className="text-[10px] sm:text-xs font-bold text-gray-300 uppercase tracking-wider">District Desks Linked</div>
              </div>
              <div className="p-4 rounded-2xl bg-gradient-to-r from-red-950/60 via-amber-950/60 to-red-950/60 border border-amber-400/40 backdrop-blur-md text-center space-y-1">
                <div className="text-2xl sm:text-3xl font-black font-serif text-yellow-300">&lt; 2 HRS</div>
                <div className="text-[10px] sm:text-xs font-bold text-amber-200 uppercase tracking-wider">Priority Inquiries Response</div>
              </div>
            </div>
          </div>

          {/* Smooth Organic Wave Divider (Transition to Warm Ivory Section) */}
          <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
            <svg
              className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-28 text-[#FAF8F5]"
              viewBox="0 0 1440 120"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,45 C280,105 460,115 720,68 C980,20 1180,85 1440,40 L1440,120 L0,120 Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 2: LUXURY IVORY CONTACT DISPATCH & SECRETARIAT DESKS */}
        {/* =================================================================== */}
        <section className="relative py-20 sm:py-24 pb-28 sm:pb-36 bg-[#FAF8F5] text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 border-t border-amber-200/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left: Contact Dispatch Form (7 Cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-amber-200/80 shadow-md space-y-6">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#B45309] font-serif block">
                  PRIORITY INQUIRY FORM
                </span>
                <h2 className="text-2xl sm:text-3xl font-black font-serif text-[#1A0508] mt-1">
                  Send a Dispatch to Central Desk
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Our operations team coordinates directly with your District Coordinator.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3 animate-in fade-in">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif font-bold text-emerald-900 text-lg">Dispatch Received Successfully</h3>
                  <p className="text-xs text-emerald-700 max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.fullName}. Your ticket has been logged and assigned to the District Coordinator for follow-up.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Contestant or Guardian Name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200/60 bg-[#FAF8F5]/60"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 99447 04699"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200/60 bg-[#FAF8F5]/60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Email Address</label>
                      <input
                        type="email"
                        placeholder="yourname@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200/60 bg-[#FAF8F5]/60"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Your Home District</label>
                      <select
                        value={formData.districtCode}
                        onChange={(e) => setFormData({ ...formData, districtCode: e.target.value })}
                        className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200/60 bg-[#FAF8F5]/60 cursor-pointer"
                      >
                        {TAMIL_NADU_DISTRICTS.map((d) => (
                          <option key={d.code} value={d.code}>
                            {d.name} ({d.code}) – {d.zone}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 block">சமையல் போட்டி பிரிவு (Culinary Category)</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200/60 bg-[#FAF8F5]/60 cursor-pointer"
                    >
                      <option value="COOKING_TRADITIONAL">பாரம்பரிய நாட்டு சமையல் (Traditional &amp; Heritage Cooking)</option>
                      <option value="COOKING_CHETTINAD">செட்டிநாடு &amp; கொங்கு ஸ்பெஷல் (Regional Delicacies &amp; Spices)</option>
                      <option value="COOKING_VIRUNDHU">அறுசுவை விருந்து &amp; பிரியாணி (Grand Feast &amp; Biryani)</option>
                      <option value="COOKING_MILLETS">சிறு தானியங்கள் &amp; பலகாரங்கள் (Millets &amp; Traditional Sweets)</option>
                      <option value="GENERAL">பொதுவான விசாரணைகள் (General District Query / Sponsorship)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 block">Subject *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Inquiring about Tirunelveli Audition Workstation Setup"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200/60 bg-[#FAF8F5]/60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 block">Your Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Please provide specifics of your inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200/60 bg-[#FAF8F5]/60 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#991B1B] hover:bg-[#B91C1C] text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer hover:shadow-red-900/20"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Dispatch to Secretariat</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right: Central Secretariat HQ & Direct Contacts (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Primary Direct Contact Card */}
              <div className="p-8 rounded-3xl bg-gradient-to-br from-white via-amber-50/50 to-white border-2 border-amber-300 shadow-md space-y-6">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#991B1B] font-serif block">
                    OFFICIAL HELPDESK
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black font-serif text-[#1A0508] mt-1">
                    Direct Secretariat Desks
                  </h3>
                </div>

                <div className="space-y-4">
                  <a
                    href="tel:+919944704699"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-amber-200/80 shadow-2xs hover:border-[#991B1B] hover:shadow-sm transition-all group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-[#991B1B] flex items-center justify-center flex-shrink-0 group-hover:bg-[#991B1B] group-hover:text-white transition-all shadow-xs">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold text-amber-800 uppercase tracking-wider block">
                        24/7 Contestant Hotline
                      </span>
                      <span className="text-base font-bold text-[#1A0508] tracking-wider group-hover:text-[#991B1B]">
                        +91 99447 04699
                      </span>
                      <span className="text-[10px] text-emerald-600 block mt-0.5">● Active now • Tamil &amp; English</span>
                    </div>
                  </a>

                  <a
                    href="mailto:thezarevents@gmail.com"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-amber-200/80 shadow-2xs hover:border-[#991B1B] hover:shadow-sm transition-all group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-[#991B1B] flex items-center justify-center flex-shrink-0 group-hover:bg-[#991B1B] group-hover:text-white transition-all shadow-xs">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold text-amber-800 uppercase tracking-wider block">
                        Central Secretariat Email
                      </span>
                      <span className="text-sm font-bold text-[#1A0508] break-all group-hover:text-[#991B1B]">
                        thezarevents@gmail.com
                      </span>
                      <span className="text-[10px] text-gray-500 block mt-0.5">Official written communications</span>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/919944704699"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-amber-200/80 shadow-2xs hover:border-emerald-600 hover:shadow-sm transition-all group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-xs">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider block">
                        WhatsApp Instant Desk
                      </span>
                      <span className="text-sm font-bold text-[#1A0508] tracking-wider group-hover:text-emerald-700">
                        Chat on WhatsApp
                      </span>
                      <span className="text-[10px] text-gray-500 block mt-0.5">Instant registration guidance</span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Physical Secretariat Locations Card */}
              <div className="p-7 rounded-3xl bg-white border border-amber-200/80 shadow-sm space-y-4">
                <h4 className="font-serif font-bold text-base text-[#1A0508] flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-amber-600" />
                  <span>Physical Secretariat Headquarters</span>
                </h4>

                <div className="space-y-3.5 text-xs text-gray-600">
                  <div className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-200/60">
                    <span className="font-extrabold text-[#991B1B] block text-xs">
                      1. Pilot District Arena Secretariat:
                    </span>
                    <p className="mt-1 text-gray-700">
                      Tirunelveli 627001, Tamil Nadu <br />
                      <span className="text-[11px] text-gray-500">Nellai Grand Convention Center Campus</span>
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200">
                    <span className="font-extrabold text-[#1A0508] block text-xs">
                      2. Chennai State Central Office:
                    </span>
                    <p className="mt-1 text-gray-700">
                      Anna Salai, Central Business District, Chennai 600002 <br />
                      <span className="text-[11px] text-gray-500">Statewide Institutional Secretariat</span>
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
