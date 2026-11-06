'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  Trophy,
  QrCode,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Bell,
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  Download,
  AlertCircle,
  Crown,
  Sparkles,
  PhoneCall,
  ExternalLink,
  Share2,
} from 'lucide-react';

export default function ContestantDashboardPage() {
  const [activeTab, setActiveTab] = useState<'pass' | 'journey' | 'results' | 'support'>('pass');
  const [supportMessage, setSupportMessage] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  // Contestant Profile & Data
  const contestant = {
    code: 'THZ-2026-TVL-00001',
    fullName: 'Senthil Kumar',
    phone: '+91 98765 43210',
    category: 'Culinary Arts & Cooking',
    district: 'Tirunelveli',
    season: 'Thezar 2026',
    status: 'APPROVED',
    journeyStep: 'Audition Scheduled',
    venue: 'Nellai Grand Convention Center & Culinary Arena',
    reportingTime: 'Feb 20, 2026 • 09:00 AM IST',
    slotNumber: 5,
    signatureDish: 'Tirunelveli Special Halwa & Mutton Sukka',
    qrToken:
      'eyJjb250ZXN0YW50SWQiOiJjb250ZXN0YW50LTAwMSIsImV2ZW50SWQiOiJldnQtdHZsLTAxIiwiY29kZSI6IlRIWi0yMDI2LVRWTC0wMDAwMSIsImlzc3VlZEF0IjoxNzM4NzY1NDAwMDAwfQ.signed_token_checksum',
  };

  const timeline = [
    { title: 'Application Submitted', date: 'Feb 01, 2026', done: true, desc: 'Application received & logged' },
    { title: 'District Verification (Tirunelveli)', date: 'Feb 03, 2026', done: true, desc: 'Documents approved by District Coordinator' },
    { title: 'Audition Scheduled', date: 'Feb 20, 2026', done: true, current: true, desc: 'Call time: 09:00 AM • Slot #5' },
    { title: 'Preliminary Round Evaluation', date: 'Feb 20, 2026', done: false, desc: '15-minute signature dish live presentation' },
    { title: 'District Semi-Final (Mystery Box)', date: 'Pending', done: false, desc: 'Top 10 District Qualifiers' },
    { title: 'District Final (Nellai Masterchef)', date: 'Pending', done: false, desc: 'District Championship Title' },
    { title: 'Chennai Grand Finale', date: 'Pending', done: false, desc: 'Compete for Chennai Luxury Villa' },
  ];

  const notifications = [
    {
      title: 'Application Approved by District Coordinator',
      time: '2 days ago',
      desc: 'Your registration documents have been verified. Your QR pass is now active.',
    },
    {
      title: 'Reporting Call Time Assigned',
      time: '1 day ago',
      desc: 'Please report at Nellai Grand Convention Center on Feb 20 at 09:00 AM.',
    },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 py-6 sm:py-10 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 w-full max-w-full overflow-x-hidden space-y-6 sm:space-y-8 font-sans">
        
        {/* Profile Card (Royal Velvet Theme, Fluid on Mobile & iPad) */}
        <div className="p-5 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#1A0205] via-[#2D040A] to-[#170104] text-white shadow-xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          {/* Subtle gold glow accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

          <div className="space-y-3 relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs sm:text-sm font-mono font-bold text-amber-950 bg-gradient-to-r from-amber-400 to-yellow-400 px-3 py-1 rounded-md shadow-sm">
                {contestant.code}
              </span>
              <span className="text-xs font-semibold text-emerald-300 bg-emerald-950/80 px-2.5 py-1 rounded-md border border-emerald-500/40 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {contestant.status}
              </span>
              <span className="text-xs font-serif font-bold text-amber-200 bg-black/40 px-2.5 py-1 rounded-md border border-amber-400/30">
                {contestant.season}
              </span>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black tracking-tight text-white">
                {contestant.fullName}
              </h1>
              <p className="text-xs sm:text-sm text-gray-300 mt-1 font-sans flex flex-wrap items-center gap-2">
                <span className="text-amber-300 font-semibold">{contestant.category}</span>
                <span>•</span>
                <span>{contestant.district} District</span>
                <span>•</span>
                <span className="font-mono text-gray-400">{contestant.phone}</span>
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 bg-black/40 backdrop-blur-md rounded-2xl border border-amber-400/25 text-xs sm:text-sm space-y-1.5 w-full md:w-auto relative z-10">
            <span className="text-gray-400 block font-medium uppercase tracking-wider text-[10px]">
              Active Competition Stage:
            </span>
            <span className="font-serif font-bold text-amber-300 text-sm sm:text-base block">
              Round 1 – Preliminary Auditions
            </span>
            <span className="text-gray-300 block font-sans text-xs">
              Slot #5 • Signature Dish Presentation
            </span>
          </div>
        </div>

        {/* Tab Navigation (Touch-Friendly Responsive Ribbon) */}
        <div className="flex items-center gap-2 border-b border-amber-200/60 pb-3 overflow-x-auto text-xs sm:text-sm font-bold whitespace-nowrap flex-nowrap scrollbar-none">
          <button
            onClick={() => setActiveTab('pass')}
            className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'pass'
                ? 'bg-gradient-to-r from-[#991B1B] to-[#B91C1C] text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-amber-50/60 border border-gray-200'
            }`}
          >
            <QrCode className="w-4 h-4 text-amber-400" /> Digital QR Pass
          </button>
          <button
            onClick={() => setActiveTab('journey')}
            className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'journey'
                ? 'bg-gradient-to-r from-[#991B1B] to-[#B91C1C] text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-amber-50/60 border border-gray-200'
            }`}
          >
            <Calendar className="w-4 h-4 text-amber-400" /> Timeline &amp; Schedule
          </button>
          <button
            onClick={() => setActiveTab('results')}
            className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'results'
                ? 'bg-gradient-to-r from-[#991B1B] to-[#B91C1C] text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-amber-50/60 border border-gray-200'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-400" /> Results &amp; Standings
          </button>
          <button
            onClick={() => setActiveTab('support')}
            className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'support'
                ? 'bg-gradient-to-r from-[#991B1B] to-[#B91C1C] text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-amber-50/60 border border-gray-200'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-amber-400" /> Helpdesk &amp; Grievance
          </button>
        </div>

        {/* TAB 1: DIGITAL QR PASS (Tablet & Mobile Optimized) */}
        {activeTab === 'pass' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            {/* Visual Pass Badge (Tablet takes md:col-span-5 lg:col-span-4) */}
            <div className="md:col-span-5 lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-white border border-amber-300 shadow-md space-y-6 text-center">
              <div className="flex items-center justify-between border-b border-amber-200/70 pb-4">
                <span className="font-serif font-black text-lg tracking-wider text-[#991B1B]">
                  THEZAR 2026
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                  OFFICIAL PASS
                </span>
              </div>

              {/* QR Image Box */}
              <div className="p-4 bg-gradient-to-b from-amber-50/50 via-white to-amber-50/50 rounded-2xl border-2 border-dashed border-amber-300 max-w-[210px] mx-auto shadow-inner">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
                    contestant.qrToken
                  )}`}
                  alt="Contestant Digital Pass QR"
                  className="w-full h-auto rounded-xl mx-auto shadow-xs"
                />
              </div>

              <div className="space-y-1">
                <span className="font-mono text-base sm:text-lg font-black text-gray-900 block">
                  {contestant.code}
                </span>
                <span className="text-sm sm:text-base font-serif font-bold text-[#991B1B] block">
                  {contestant.fullName}
                </span>
                <span className="text-xs text-gray-500 block font-sans">
                  {contestant.signatureDish}
                </span>
              </div>

              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full min-h-[46px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-[#991B1B] hover:bg-[#B91C1C] text-white flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-95"
                >
                  <Download className="w-4 h-4" /> Download Official PDF Pass
                </button>
              </div>
            </div>

            {/* Reporting Instructions (Tablet takes md:col-span-7 lg:col-span-8) */}
            <div className="md:col-span-7 lg:col-span-8 space-y-6">
              
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-amber-200/80 shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-gray-900 text-base sm:text-lg flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-amber-600" />
                  Audition Schedule &amp; Reporting Details
                </h3>
                <div className="text-xs sm:text-sm text-gray-700 space-y-2.5 font-sans bg-amber-50/30 p-4 rounded-2xl border border-amber-200/60">
                  <p className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-amber-200/40 pb-2">
                    <strong className="text-gray-900">Reporting Date:</strong>
                    <span className="font-semibold text-[#991B1B]">Friday, February 20, 2026</span>
                  </p>
                  <p className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-amber-200/40 pb-2">
                    <strong className="text-gray-900">Assigned Call Time:</strong>
                    <span className="font-semibold text-emerald-800">09:00 AM IST (Slot #5)</span>
                  </p>
                  <p className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <strong className="text-gray-900">Venue:</strong>
                    <span className="font-medium text-gray-700 sm:text-right">{contestant.venue}</span>
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-amber-50/80 via-white to-amber-50/80 border border-amber-300/80 text-xs sm:text-sm text-amber-950 space-y-2.5 shadow-2xs">
                <span className="font-serif font-bold flex items-center gap-2 text-[#991B1B] text-sm">
                  <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" /> On-Ground Arrival Guidelines:
                </span>
                <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-sans">
                  <li>Present this digital QR pass at the entrance gate scanner for fast verification.</li>
                  <li>Carry original government ID proof (Aadhaar / Voter ID / Driving License).</li>
                  <li>Report 30 minutes before your assigned call time for kitchen induction and workstation setup.</li>
                  <li>All specialty regional ingredients for your signature dish should be prepped per jury guidelines.</li>
                </ul>
              </div>

              {/* Recent Notifications feed */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-amber-200/80 shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-gray-900 text-sm sm:text-base flex items-center gap-2">
                  <Bell className="w-4 h-4 text-amber-600" /> Official Secretariat Notifications
                </h3>
                <div className="space-y-3">
                  {notifications.map((n, i) => (
                    <div key={i} className="text-xs sm:text-sm border-b border-gray-100 pb-3 last:border-b-0 space-y-1">
                      <div className="flex items-center justify-between font-semibold text-gray-900">
                        <span>{n.title}</span>
                        <span className="text-[11px] text-gray-400 font-normal">{n.time}</span>
                      </div>
                      <p className="text-gray-600 text-xs">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: JOURNEY TIMELINE (Responsive Stepped Flow) */}
        {activeTab === 'journey' && (
          <div className="p-6 sm:p-8 bg-white rounded-3xl shadow-md border border-amber-200/80 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-black text-gray-900">
                Your Competition Progression
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-sans mt-0.5">
                Track every stage from district auditions to the Chennai Grand Finale.
              </p>
            </div>

            <div className="space-y-6 relative pl-6 border-l-2 border-amber-300 ml-2 pt-2">
              {timeline.map((item, idx) => (
                <div key={idx} className="relative space-y-1">
                  <div
                    className={`w-4 h-4 rounded-full absolute -left-[33px] top-1 border-2 border-white shadow-2xs ${
                      item.done ? 'bg-emerald-600' : 'bg-gray-300'
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`font-serif font-bold text-sm sm:text-base ${
                        item.done ? 'text-gray-900' : 'text-gray-400'
                      }`}
                    >
                      {item.title}
                    </h3>
                    {item.current && (
                      <span className="text-[10px] bg-gradient-to-r from-amber-500 to-yellow-500 text-amber-950 px-2.5 py-0.5 rounded-full font-bold shadow-2xs">
                        Active Stage
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 font-sans">{item.desc}</p>
                  <span className="text-[11px] font-mono text-amber-800 font-semibold block">{item.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: RESULTS (Royal Standings Preview) */}
        {activeTab === 'results' && (
          <div className="p-8 sm:p-12 bg-white rounded-3xl shadow-md border border-amber-200/80 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center mx-auto text-amber-950 shadow-md">
              <Trophy className="w-8 h-8" />
            </div>
            <div className="space-y-2 max-w-lg mx-auto">
              <h3 className="font-serif font-black text-gray-900 text-xl sm:text-2xl">
                Preliminary Audition In Progress
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed">
                Your audition scorecard is scheduled for independent jury evaluation on February 20, 2026.
                Once submitted, sealed, and approved by the Result Approver, official scores will publish here automatically.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/leaderboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#991B1B] text-white hover:bg-[#B91C1C] transition-all shadow-sm"
              >
                <span>View Statewide Public Leaderboard</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* TAB 4: SUPPORT (Touch-Friendly Grievance Desk) */}
        {activeTab === 'support' && (
          <div className="p-6 sm:p-8 bg-white rounded-3xl shadow-md border border-amber-200/80 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-black text-gray-900">
                Contestant Grievance &amp; Secretariat Helpdesk
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-sans mt-0.5">
                Need to request a schedule adjustment, report an allergy, or ask a question? Our support team responds within 24 hours.
              </p>
            </div>

            {ticketSubmitted ? (
              <div className="p-5 bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs sm:text-sm rounded-2xl flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 flex-shrink-0" />
                <div>
                  <strong className="block font-semibold">Grievance Ticket Logged Successfully</strong>
                  <span>Ticket #TKT-2026-904 assigned to Tirunelveli District Coordinator.</span>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (supportMessage) setTicketSubmitted(true);
                }}
                className="space-y-4 text-xs sm:text-sm font-sans"
              >
                <div>
                  <label className="block font-semibold text-gray-800 mb-1.5">
                    Issue Category
                  </label>
                  <select className="w-full min-h-[46px] p-3 rounded-xl border border-gray-300 focus:border-[#991B1B] focus:ring-2 focus:ring-amber-200/60 outline-none bg-white text-xs sm:text-sm">
                    <option>Audition Scheduling / Call Time Query</option>
                    <option>Signature Dish / Recipe Correction</option>
                    <option>Special Dietary or Allergy Declaration</option>
                    <option>Document Verification Status</option>
                    <option>Other Secretariat Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-800 mb-1.5">
                    Detailed Message
                  </label>
                  <textarea
                    rows={4}
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    placeholder="Describe your question or request clearly..."
                    className="w-full p-3.5 sm:p-4 rounded-xl border border-gray-300 focus:border-[#991B1B] focus:ring-2 focus:ring-amber-200/60 outline-none text-xs sm:text-sm bg-amber-50/20"
                    required
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[46px] px-6 py-3 rounded-xl font-serif font-bold text-xs sm:text-sm bg-[#991B1B] hover:bg-[#B91C1C] text-white shadow-sm transition-all cursor-pointer"
                  >
                    Submit Support Ticket
                  </button>

                  <a
                    href="https://wa.me/919944704699"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto min-h-[46px] px-5 py-3 rounded-xl font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>WhatsApp Urgent Helpline</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
