'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  Trophy,
  Users,
  Calendar,
  Award,
  Bell,
  Settings,
  FileText,
  BarChart3,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  ChevronRight,
  Send,
  Crown,
  Search,
} from 'lucide-react';
import { TAMIL_NADU_DISTRICTS } from '@thezar/shared';

export default function CentralAdminDashboardPage() {
  const [activeSection, setActiveSection] = useState<'overview' | 'districts' | 'results' | 'broadcast'>('overview');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastSent, setBroadcastSent] = useState(false);
  const [districtSearch, setDistrictSearch] = useState('');

  // KPIs
  const kpis = {
    totalRegistrations: 1248,
    approvedApplications: 980,
    pendingVerification: 184,
    rejectedApplications: 84,
    activeDistricts: 38,
    activeCategories: 4,
    upcomingEvents: 12,
    completedEvents: 4,
    qualifiedContestants: 120,
  };

  const filteredDistricts = TAMIL_NADU_DISTRICTS.filter((d) =>
    d.name.toLowerCase().includes(districtSearch.toLowerCase()) ||
    d.code.toLowerCase().includes(districtSearch.toLowerCase()) ||
    d.zone.toLowerCase().includes(districtSearch.toLowerCase())
  );

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage) return;
    setBroadcastSent(true);
    setTimeout(() => {
      setBroadcastSent(false);
      setBroadcastMessage('');
    }, 3000);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 py-6 sm:py-10 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 w-full max-w-full space-y-6 sm:space-y-8 font-sans">
        
        {/* Admin Header (Royal Velvet & Gold) */}
        <div className="p-5 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#1A0205] via-[#2D040A] to-[#170104] text-white shadow-xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative overflow-hidden">
          <div className="space-y-2 relative z-10">
            <span className="text-[10px] sm:text-xs font-mono font-bold text-amber-300 bg-amber-950/80 px-2.5 sm:px-3 py-1 rounded-full border border-amber-400/40 inline-flex items-center gap-1.5 shadow-2xs">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              CENTRAL COMPETITION GOVERNANCE • SUPER ADMIN COMMAND
            </span>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-serif font-black tracking-tight text-white">
              Thezar Master Command Center
            </h1>
            <p className="text-xs sm:text-sm text-gray-300">
              Statewide administrative authority across all 38 districts of Tamil Nadu.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 relative z-10 w-full sm:w-auto">
            <Link
              href="/operations/control-room"
              className="flex-1 sm:flex-none min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-500 to-yellow-500 text-amber-950 shadow-sm flex items-center justify-center gap-1.5 transition-all hover:brightness-105 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Live Control Room
            </Link>
            <Link
              href="/judge/dashboard"
              className="flex-1 sm:flex-none min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-amber-400/40 text-amber-300 hover:bg-amber-400 hover:text-amber-950 flex items-center justify-center gap-1.5 transition-all bg-black/40 cursor-pointer"
            >
              Jury Scorecards
            </Link>
          </div>
        </div>

        {/* Admin Navigation Ribbon (Swipeable tabs on mobile & tablet) */}
        <div className="flex items-center gap-2 border-b border-amber-200/60 pb-3 overflow-x-auto text-xs sm:text-sm font-bold scrollbar-none whitespace-nowrap flex-nowrap">
          <button
            onClick={() => setActiveSection('overview')}
            className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeSection === 'overview'
                ? 'bg-[#991B1B] text-white shadow-sm'
                : 'bg-white text-gray-700 hover:bg-amber-50/60 border border-gray-200'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-amber-400" /> Overview &amp; Statewide KPIs
          </button>
          <button
            onClick={() => setActiveSection('districts')}
            className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeSection === 'districts'
                ? 'bg-[#991B1B] text-white shadow-sm'
                : 'bg-white text-gray-700 hover:bg-amber-50/60 border border-gray-200'
            }`}
          >
            <MapPin className="w-4 h-4 text-amber-400" /> 38 Districts Registry
          </button>
          <button
            onClick={() => setActiveSection('results')}
            className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeSection === 'results'
                ? 'bg-[#991B1B] text-white shadow-sm'
                : 'bg-white text-gray-700 hover:bg-amber-50/60 border border-gray-200'
            }`}
          >
            <Award className="w-4 h-4 text-amber-400" /> Results Sign-off &amp; Publish
          </button>
          <button
            onClick={() => setActiveSection('broadcast')}
            className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeSection === 'broadcast'
                ? 'bg-[#991B1B] text-white shadow-sm'
                : 'bg-white text-gray-700 hover:bg-amber-50/60 border border-gray-200'
            }`}
          >
            <Bell className="w-4 h-4 text-amber-400" /> State Broadcast Desk
          </button>
        </div>

        {/* SECTION: OVERVIEW */}
        {activeSection === 'overview' && (
          <div className="space-y-6 sm:space-y-8">
            {/* KPI Cards Grid (2-col mobile, 3-col tablet, 5-col desktop) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 md:gap-5">
              <div className="p-4 sm:p-5 bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-amber-200/80 space-y-1">
                <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider block">
                  Total Registrations
                </span>
                <div className="text-xl sm:text-2xl font-serif font-black text-gray-900">
                  {kpis.totalRegistrations}
                </div>
                <span className="text-[10px] sm:text-xs text-emerald-800 font-semibold block">Across 38 Districts</span>
              </div>

              <div className="p-4 sm:p-5 bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-amber-200/80 space-y-1">
                <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider block">
                  Verified Passes
                </span>
                <div className="text-xl sm:text-2xl font-serif font-black text-emerald-700">
                  {kpis.approvedApplications}
                </div>
                <span className="text-[10px] sm:text-xs text-gray-500 block">QR Passes Active</span>
              </div>

              <div className="p-4 sm:p-5 bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-amber-200/80 space-y-1">
                <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider block">
                  Pending Review
                </span>
                <div className="text-xl sm:text-2xl font-serif font-black text-[#991B1B]">
                  {kpis.pendingVerification}
                </div>
                <span className="text-[10px] sm:text-xs text-amber-800 font-semibold block">In Coordinator Queue</span>
              </div>

              <div className="p-4 sm:p-5 bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-amber-200/80 space-y-1">
                <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider block">
                  Active Districts
                </span>
                <div className="text-xl sm:text-2xl font-serif font-black text-gray-900">
                  {kpis.activeDistricts} / 38
                </div>
                <span className="text-[10px] sm:text-xs text-amber-800 font-semibold block">100% Representation</span>
              </div>

              <div className="p-4 sm:p-5 bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-amber-200/80 space-y-1 col-span-2 sm:col-span-1">
                <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider block">
                  Qualified Finalists
                </span>
                <div className="text-xl sm:text-2xl font-serif font-black text-[#991B1B]">
                  {kpis.qualifiedContestants}
                </div>
                <span className="text-[10px] sm:text-xs text-gray-500 block">Grand Finale Candidates</span>
              </div>
            </div>

            {/* Participation & Activity Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              
              {/* Category Breakdown */}
              <div className="p-5 sm:p-7 bg-white rounded-3xl shadow-sm border border-amber-200/80 space-y-4">
                <h3 className="font-serif font-bold text-gray-900 text-sm sm:text-base uppercase tracking-wider">
                  Registration by Talent Discipline
                </h3>
                <div className="space-y-3.5 text-xs sm:text-sm font-sans">
                  <div>
                    <div className="flex items-center justify-between font-semibold mb-1 text-gray-800">
                      <span>Culinary Arts &amp; Cooking (Pilot Arena)</span>
                      <span className="font-mono text-[#991B1B]">540 (43%)</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-[#991B1B] h-full w-[43%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between font-semibold mb-1 text-gray-800">
                      <span>பாரம்பரிய நாட்டு சமையல் (Traditional &amp; Heritage)</span>
                      <span className="font-mono text-amber-900 font-bold">540 (43%)</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-[#991B1B] h-full w-[43%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between font-semibold mb-1 text-gray-800">
                      <span>செட்டிநாடு &amp; கொங்கு ஸ்பெஷல் (Regional Delicacies)</span>
                      <span className="font-mono text-amber-800">320 (26%)</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-amber-600 h-full w-[26%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between font-semibold mb-1 text-gray-800">
                      <span>அறுசுவை விருந்து &amp; பிரியாணி (Grand Feast &amp; Biryani)</span>
                      <span className="font-mono text-amber-900">268 (21%)</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-yellow-600 h-full w-[21%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between font-semibold mb-1 text-gray-800">
                      <span>சிறு தானியங்கள் &amp; பலகாரங்கள் (Millets &amp; Sweets)</span>
                      <span className="font-mono text-emerald-800">120 (10%)</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-600 h-full w-[10%]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Real-time Audit Trail */}
              <div className="p-5 sm:p-7 bg-white rounded-3xl shadow-sm border border-amber-200/80 space-y-4">
                <h3 className="font-serif font-bold text-gray-900 text-sm sm:text-base uppercase tracking-wider">
                  Live Audit Activity Trail
                </h3>
                <div className="space-y-3 text-xs sm:text-sm font-sans divide-y divide-gray-100">
                  <div className="pt-2.5 first:pt-0 flex items-center justify-between">
                    <div>
                      <strong className="text-gray-900 block font-serif">Scorecard Sealed</strong>
                      <span className="text-gray-500 text-xs">Chef Damu scored THZ-2026-TVL-00001 (94.5/100)</span>
                    </div>
                    <span className="text-[11px] text-gray-400 font-mono">10m ago</span>
                  </div>
                  <div className="pt-2.5 flex items-center justify-between">
                    <div>
                      <strong className="text-gray-900 block font-serif">Application Approved</strong>
                      <span className="text-gray-500 text-xs">Tirunelveli Coordinator verified THZ-2026-TVL-00012</span>
                    </div>
                    <span className="text-[11px] text-gray-400 font-mono">25m ago</span>
                  </div>
                  <div className="pt-2.5 flex items-center justify-between">
                    <div>
                      <strong className="text-gray-900 block font-serif">Gate Check-In Verified</strong>
                      <span className="text-gray-500 text-xs">Contestant THZ-2026-TVL-00005 checked in at gate</span>
                    </div>
                    <span className="text-[11px] text-gray-400 font-mono">40m ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SECTION: 38 DISTRICTS CONTROL */}
        {activeSection === 'districts' && (
          <div className="p-5 sm:p-7 md:p-8 bg-white rounded-3xl shadow-md border border-amber-200/80 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-200/60 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-black text-gray-900">
                  38 Tamil Nadu Districts Network
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 font-sans mt-0.5">
                  Assigned coordinators, active event venues, and registration quotas across all 38 districts.
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-amber-700 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter district name or code..."
                  value={districtSearch}
                  onChange={(e) => setDistrictSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 focus:border-[#991B1B] outline-none bg-amber-50/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {filteredDistricts.map((d) => (
                <div
                  key={d.code}
                  className={`p-3.5 rounded-2xl border text-xs space-y-1 transition-all ${
                    d.code === 'TVL'
                      ? 'border-[#991B1B] bg-gradient-to-br from-red-50 to-amber-50 shadow-xs'
                      : 'border-gray-200 bg-white hover:border-amber-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[#991B1B] font-black">{d.code}</span>
                    <span className="text-[10px] text-gray-400 font-medium">{d.zone}</span>
                  </div>
                  <strong className="text-gray-900 font-serif block truncate text-sm">{d.name}</strong>
                  <span className="text-[10px] text-emerald-800 font-semibold block">Coordinator Active</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION: RESULTS SIGN-OFF */}
        {activeSection === 'results' && (
          <div className="p-5 sm:p-7 md:p-8 bg-white rounded-3xl shadow-md border border-amber-200/80 space-y-6">
            <div className="border-b border-amber-200/60 pb-4">
              <h2 className="text-xl sm:text-2xl font-serif font-black text-gray-900">
                Official Result Approval &amp; Statewide Publication
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-sans mt-0.5">
                Review verified scores aggregated across jury members, verify tie-breakers, and sign off for publication.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-50/80 via-white to-amber-50/80 border border-amber-300 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-md border border-amber-300 inline-block">
                    ROUND 1 PRELIMINARY
                  </span>
                  <h3 className="font-serif font-black text-gray-900 text-lg sm:text-xl">
                    Tirunelveli Culinary Auditions – Final Results
                  </h3>
                  <p className="text-xs text-gray-600 font-sans">
                    Status: <strong className="text-emerald-700">PUBLISHED &amp; VERIFIED</strong> • Approved by Dr. K. Rathinam
                  </p>
                </div>

                <Link
                  href="/leaderboard"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#991B1B] hover:bg-[#B91C1C] text-white shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  View Published Standings →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* SECTION: STATE BROADCAST */}
        {activeSection === 'broadcast' && (
          <div className="p-5 sm:p-7 md:p-8 bg-white rounded-3xl shadow-md border border-amber-200/80 space-y-6 max-w-3xl">
            <div className="border-b border-amber-200/60 pb-4">
              <h2 className="text-xl sm:text-2xl font-serif font-black text-gray-900">
                Statewide Notification Broadcast Desk
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-sans mt-0.5">
                Send urgent announcements via SMS, WhatsApp Business API, and contestant in-app notification queue.
              </p>
            </div>

            {broadcastSent && (
              <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs sm:text-sm rounded-2xl flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>Broadcast message queued into Outbox for immediate background delivery!</span>
              </div>
            )}

            <form onSubmit={handleSendBroadcast} className="space-y-4 text-xs sm:text-sm font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-gray-800 mb-1.5">Target District</label>
                  <select className="w-full min-h-[44px] p-2.5 rounded-xl border border-gray-300 focus:border-[#991B1B] outline-none bg-white text-xs sm:text-sm">
                    <option value="ALL">All 38 Districts (Statewide)</option>
                    <option value="TVL">Tirunelveli Only (Pilot Group)</option>
                    <option value="CHE">Chennai Only</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-800 mb-1.5">Target Channel</label>
                  <select className="w-full min-h-[44px] p-2.5 rounded-xl border border-gray-300 focus:border-[#991B1B] outline-none bg-white text-xs sm:text-sm">
                    <option value="WHATSAPP">WhatsApp Business API</option>
                    <option value="SMS">SMS Text Alert</option>
                    <option value="IN_APP">In-App Dashboard Feed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-800 mb-1.5">Broadcast Message Content *</label>
                <textarea
                  rows={4}
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  placeholder="Vanakkam! Reporting time for Batch A culinary auditions has been confirmed. Please check your digital QR pass..."
                  className="w-full p-3.5 rounded-xl border border-gray-300 focus:border-[#991B1B] outline-none text-xs sm:text-sm bg-amber-50/20"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] py-3 rounded-xl font-serif font-bold text-xs sm:text-sm bg-[#991B1B] hover:bg-[#B91C1C] text-white shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Send className="w-4 h-4" /> Queue Broadcast for Immediate Dispatch
              </button>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
