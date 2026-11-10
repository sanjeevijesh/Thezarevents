'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { InteractiveCulinaryArtifact } from '@/components/InteractiveCookingToys';
import {
  Calendar,
  MapPin,
  Clock,
  Building2,
  CheckCircle2,
  Sparkles,
  Trophy,
  Filter,
  Search,
  Users,
  ShieldCheck,
  Flame,
  Utensils,
  Music,
  ArrowRight,
  Download,
  AlertCircle,
  QrCode,
  FileText,
  HelpCircle,
  Phone,
  Crown,
  ChevronRight,
} from 'lucide-react';

interface EventItem {
  id: string;
  title: string;
  tamilTitle?: string;
  category: string;
  categoryKey: 'traditional' | 'chettinad' | 'virundhu' | 'millets' | 'all';
  district: string;
  districtCode: string;
  zone: string;
  venue: string;
  address: string;
  date: string;
  dateBadge: { day: string; month: string; year: string };
  time: string;
  reportingTime: string;
  status: 'Open' | 'Scheduled' | 'Upcoming' | 'Grand Finale';
  spotsLeft: string;
  isPilot?: boolean;
}

const allEvents: EventItem[] = [
  {
    id: 'evt-tvl-01',
    title: 'Tirunelveli Culinary Auditions – Batch A',
    category: 'Traditional Heritage Cooking',
    categoryKey: 'traditional',
    district: 'Tirunelveli',
    districtCode: 'TVL',
    zone: 'South Zone',
    venue: 'Nellai Grand Convention Center & Culinary Arena',
    address: 'South Bypass Road, Vannarpettai, Tirunelveli 627003',
    date: 'February 20, 2026',
    dateBadge: { day: '20', month: 'FEB', year: '2026' },
    time: '09:00 AM – 05:00 PM',
    reportingTime: '08:15 AM Sharp',
    status: 'Open',
    spotsLeft: 'Few Slots Left',
    isPilot: true,
  },
  {
    id: 'evt-tvl-02',
    title: 'Tirunelveli Culinary Auditions – Batch B',
    category: 'Chettinad & Regional Delicacies',
    categoryKey: 'chettinad',
    district: 'Tirunelveli',
    districtCode: 'TVL',
    zone: 'South Zone',
    venue: 'Nellai Grand Convention Center & Culinary Arena',
    address: 'South Bypass Road, Vannarpettai, Tirunelveli 627003',
    date: 'February 21, 2026',
    dateBadge: { day: '21', month: 'FEB', year: '2026' },
    time: '09:00 AM – 05:00 PM',
    reportingTime: '08:15 AM Sharp',
    status: 'Open',
    spotsLeft: 'Registering Now',
    isPilot: true,
  },
  {
    id: 'evt-mdu-01',
    title: 'Madurai Regional Heritage Showcase & Kari Feast',
    category: 'Grand Festive Feast & Biryani',
    categoryKey: 'virundhu',
    district: 'Madurai',
    districtCode: 'MDU',
    zone: 'South Zone',
    venue: 'Madurai Meenakshi Cultural Auditorium Hall',
    address: 'KK Nagar Ring Road, Madurai 625020',
    date: 'March 10, 2026',
    dateBadge: { day: '10', month: 'MAR', year: '2026' },
    time: '09:30 AM – 05:30 PM',
    reportingTime: '08:45 AM Sharp',
    status: 'Scheduled',
    spotsLeft: 'Opens Feb 15',
  },
  {
    id: 'evt-cbe-01',
    title: 'Coimbatore Kongu Nattu Kozhi & Traditional Flavors',
    category: 'Chettinad & Regional Delicacies',
    categoryKey: 'chettinad',
    district: 'Coimbatore',
    districtCode: 'CBE',
    zone: 'West Zone',
    venue: 'CODISSIA Trade Fair Arena – Master Kitchen Hall',
    address: 'GV Fair Grounds, Avinashi Road, Coimbatore 641014',
    date: 'April 18, 2026',
    dateBadge: { day: '18', month: 'APR', year: '2026' },
    time: '09:00 AM – 06:00 PM',
    reportingTime: '08:00 AM Sharp',
    status: 'Upcoming',
    spotsLeft: 'Opens March 1',
  },
  {
    id: 'evt-trc-01',
    title: 'Trichy Kaveri Delta Chola Virundhu & Millets Challenge',
    category: 'Millets, Wellness & Sweets',
    categoryKey: 'millets',
    district: 'Tiruchirappalli',
    districtCode: 'TRC',
    zone: 'Central Zone',
    venue: 'Kalaignar Memorial Arts Auditorium Kitchen Complex',
    address: 'Cantonment Main Road, Trichy 620001',
    date: 'May 23, 2026',
    dateBadge: { day: '23', month: 'MAY', year: '2026' },
    time: '09:30 AM – 05:00 PM',
    reportingTime: '08:30 AM Sharp',
    status: 'Upcoming',
    spotsLeft: 'Opens April 1',
  },
  {
    id: 'evt-che-grand',
    title: 'THEZAR 2026 Mega Grand Finale – State Championship',
    category: 'Grand Finale Arena (All Tracks)',
    categoryKey: 'all',
    district: 'Chennai',
    districtCode: 'CHE',
    zone: 'North Zone',
    venue: 'Jawaharlal Nehru Indoor Stadium & Master Kitchen Dome',
    address: 'Sydenhams Road, Periamet, Chennai 600003',
    date: 'December 12, 2026',
    dateBadge: { day: '12', month: 'DEC', year: '2026' },
    time: '03:00 PM – 10:30 PM',
    reportingTime: '01:00 PM for Finalists',
    status: 'Grand Finale',
    spotsLeft: '38 District Winners',
  },
];

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredEvents = allEvents.filter((evt) => {
    const matchesCategory =
      selectedCategory === 'all' || evt.categoryKey === selectedCategory;
    const matchesZone = selectedZone === 'all' || evt.zone === selectedZone;
    const matchesSearch =
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.districtCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.venue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesZone && matchesSearch;
  });

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#0A0204] text-white w-full max-w-full">
        {/* =================================================================== */}
        {/* SECTION 1: ROYAL CINEMATIC EVENTS HERO WITH AUDITORIUM STAGE BG */}
        {/* =================================================================== */}
        <section className="relative pt-16 sm:pt-28 pb-28 sm:pb-40 overflow-hidden bg-[#0A0204] text-white w-full max-w-full">
          {/* Majestic Culinary Championship Stage Background */}
          <div className="absolute inset-0 z-0">
            <img
              src="/cooking-hero-stage.jpg"
              alt="Thezar Royal Culinary Stage & Live Cooking Stations"
              className="w-full h-full object-cover object-center brightness-[0.38] contrast-[1.12]"
            />
            {/* Cinematic Radial & Linear Vignettes */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0204] via-[#0A0204]/60 to-[#0A0204]/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0204]/85 via-transparent to-[#0A0204]/85" />
          </div>

          {/* Ambient Lighting & Royal Mesh Radial Gradients (Contained) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] sm:w-[1000px] h-[400px] sm:h-[550px] bg-gradient-to-b from-amber-500/25 via-red-900/15 to-transparent rounded-full blur-3xl pointer-events-none z-1" />
          <div className="absolute top-1/4 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none z-1" />
          <div className="absolute bottom-10 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-red-600/20 rounded-full blur-3xl pointer-events-none z-1" />

          {/* Decorative Golden Corner Accents */}
          <div className="absolute top-6 left-6 w-16 sm:w-20 h-16 sm:h-20 pointer-events-none opacity-40 hidden sm:block z-1">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full stroke-amber-400">
              <path d="M0 40 L0 0 L40 0" strokeWidth="2" />
              <circle cx="12" cy="12" r="3" fill="#F59E0B" />
            </svg>
          </div>
          <div className="absolute top-6 right-6 w-16 sm:w-20 h-16 sm:h-20 pointer-events-none opacity-40 hidden sm:block z-1">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full stroke-amber-400">
              <path d="M100 40 L100 0 L60 0" strokeWidth="2" />
              <circle cx="88" cy="12" r="3" fill="#F59E0B" />
            </svg>
          </div>

          <div className="relative z-10 w-full max-w-full px-3.5 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 space-y-8 sm:space-y-10">
            {/* Top Pill & Headline */}
            <div className="text-center max-w-4xl mx-auto space-y-3.5 sm:space-y-4">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-950/70 via-black/60 to-transparent border-l-2 border-amber-400 shadow-sm text-xs sm:text-sm font-serif tracking-[0.2em] uppercase">
                <span className="font-bold text-amber-200">OFFICIAL 2026 CALENDAR</span>
                <span className="text-amber-400/50">•</span>
                <span className="text-gray-200 font-sans text-xs tracking-wider font-semibold">38 DISTRICT ARENAS</span>
                <span className="hidden sm:inline text-amber-400/50">•</span>
                <span className="hidden sm:inline text-amber-300 font-serif">பாரம்பரிய சமையல்</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-white leading-tight uppercase break-words">
                TAMIL NADU CULINARY LEAGUE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 font-heading">
                  STATEWIDE ARENA FIXTURES 2026
                </span>
              </h1>

              <div className="flex items-center justify-center gap-3 pt-1">
                <div className="h-[1.5px] w-16 bg-gradient-to-r from-transparent to-amber-400" />
                <Crown className="w-4 h-4 text-amber-400" />
                <div className="h-[1.5px] w-16 bg-gradient-to-l from-transparent to-amber-400" />
              </div>

              <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed font-sans">
                Explore confirmed reporting dates, master culinary workstation venues, jury guidelines, and reporting protocols for the 2026 season — from the Tirunelveli pilot arena to the Chennai Grand Finale.
              </p>

              {/* Interactive Culinary Medallions (Live Workstations & Trophy) */}
              <div className="flex items-center justify-center gap-6 sm:gap-12 pt-3 pb-1">
                <InteractiveCulinaryArtifact type="cooker" size="sm" />
                <InteractiveCulinaryArtifact type="ladle" size="sm" />
              </div>
            </div>

            {/* 4 Hero Highlight Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-6xl mx-auto pt-2 sm:pt-4">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-amber-400/25 backdrop-blur-md text-center space-y-1 hover:border-amber-400/50 transition-all">
                <div className="text-2xl sm:text-3xl font-black font-serif text-amber-300">38</div>
                <div className="text-[10px] sm:text-xs font-bold text-gray-300 uppercase tracking-wider">District Culinary Arenas</div>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-amber-400/25 backdrop-blur-md text-center space-y-1 hover:border-amber-400/50 transition-all">
                <div className="text-2xl sm:text-3xl font-black font-serif text-amber-300">TVL</div>
                <div className="text-[10px] sm:text-xs font-bold text-gray-300 uppercase tracking-wider">Pilot Audition Arena</div>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-amber-400/25 backdrop-blur-md text-center space-y-1 hover:border-amber-400/50 transition-all">
                <div className="text-2xl sm:text-3xl font-black font-serif text-amber-300">100%</div>
                <div className="text-[10px] sm:text-xs font-bold text-gray-300 uppercase tracking-wider">Live Cooking Stations</div>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-red-950/60 via-amber-950/60 to-red-950/60 border border-amber-400/40 backdrop-blur-md text-center space-y-1">
                <div className="text-2xl sm:text-3xl font-black font-serif text-yellow-300">1 Luxury Villa</div>
                <div className="text-[10px] sm:text-xs font-bold text-amber-200 uppercase tracking-wider">Chennai Grand Finale Prize</div>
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
        {/* SECTION 2: LUXURY IVORY FIXTURES & INTERACTIVE FILTER ENGINE */}
        {/* =================================================================== */}
        <section className="relative py-14 sm:py-24 pb-20 sm:pb-36 bg-[#FAF8F5] text-[#1A0508] w-full max-w-full px-3.5 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 border-t border-amber-200/40 overflow-hidden">
          <div className="space-y-8 sm:space-y-12 max-w-full">
            
            {/* Filter and Search Control Bar */}
            <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-white border border-amber-200/80 shadow-md space-y-4 sm:space-y-5 max-w-full overflow-hidden">
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4">
                
                {/* Search Box */}
                <div className="relative flex-1 min-w-0">
                  <Search className="w-4 h-4 text-amber-700 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by district (e.g. Tirunelveli), venue, or event name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 text-xs sm:text-sm rounded-xl sm:rounded-2xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200/60 bg-[#FAF8F5]/60 min-h-[44px]"
                  />
                </div>

                {/* Zone Selector */}
                <div className="flex items-center gap-2 min-w-0">
                  <Filter className="w-4 h-4 text-amber-700 hidden sm:block flex-shrink-0" />
                  <select
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                    className="w-full lg:w-auto px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl border border-gray-200 text-xs sm:text-sm font-semibold text-gray-700 bg-white focus:outline-none focus:border-amber-500 cursor-pointer min-h-[44px]"
                  >
                    <option value="all">All Regional Zones (38 Districts)</option>
                    <option value="South Zone">South Zone (Tirunelveli, Madurai, Tenkasi...)</option>
                    <option value="West Zone">West Zone (Coimbatore, Salem, Erode...)</option>
                    <option value="Central Zone">Central Zone (Trichy, Thanjavur...)</option>
                    <option value="North Zone">North Zone (Chennai, Kanchipuram...)</option>
                  </select>
                </div>
              </div>

              {/* Culinary Category Pills (Touch scroll with min-w-0 to prevent flex expansion) */}
              <div className="w-full min-w-0 max-w-full flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-1 pt-1 scrollbar-none">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-[#991B1B] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Categories
                </button>
                <button
                  onClick={() => setSelectedCategory('traditional')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    selectedCategory === 'traditional'
                      ? 'bg-[#991B1B] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5 text-amber-500" />
                  Traditional Heritage
                </button>
                <button
                  onClick={() => setSelectedCategory('chettinad')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    selectedCategory === 'chettinad'
                      ? 'bg-[#991B1B] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Utensils className="w-3.5 h-3.5 text-amber-500" />
                  Chettinad &amp; Regional
                </button>
                <button
                  onClick={() => setSelectedCategory('virundhu')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    selectedCategory === 'virundhu'
                      ? 'bg-[#991B1B] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  Festive Feast &amp; Biryani
                </button>
                <button
                  onClick={() => setSelectedCategory('millets')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    selectedCategory === 'millets'
                      ? 'bg-[#991B1B] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Millets &amp; Sweets
                </button>
              </div>
            </div>

            {/* List of Luxury Event Cards */}
            <div className="space-y-5">
              {filteredEvents.map((evt) => {
                const isOpen = evt.status === 'Open';
                const isGrandFinale = evt.status === 'Grand Finale';

                return (
                  <div
                    key={evt.id}
                    className={`p-6 sm:p-8 rounded-3xl border transition-all relative overflow-hidden group ${
                      isGrandFinale
                        ? 'bg-gradient-to-r from-[#200206] via-[#38040B] to-[#1A0105] text-white border-amber-400 shadow-xl'
                        : 'bg-white border-amber-200/80 shadow-sm hover:border-[#991B1B]/40 hover:shadow-lg'
                    }`}
                  >
                    {/* Top Right Ribbon / Badge */}
                    {evt.isPilot && (
                      <div className="absolute top-0 right-0">
                        <div className="bg-gradient-to-l from-amber-500 to-amber-600 text-amber-950 font-black text-[10px] tracking-widest uppercase px-4 py-1 rounded-bl-xl shadow-xs">
                          ★ 1ST STATE PILOT ARENA
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                      
                      {/* Left: Date Medallion & Info */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 flex-1">
                        
                        {/* Date Medallion */}
                        <div
                          className={`w-20 h-22 sm:w-22 sm:h-24 rounded-2xl flex flex-col items-center justify-center p-2 text-center flex-shrink-0 shadow-sm border ${
                            isGrandFinale
                              ? 'bg-gradient-to-b from-amber-500 to-amber-700 border-yellow-300 text-amber-950'
                              : 'bg-gradient-to-b from-amber-50 via-white to-amber-100/60 border-amber-300 text-[#991B1B]'
                          }`}
                        >
                          <span className="text-[10px] font-extrabold uppercase tracking-widest block font-serif">
                            {evt.dateBadge.month}
                          </span>
                          <span className="text-2xl sm:text-3xl font-black font-serif leading-none my-0.5">
                            {evt.dateBadge.day}
                          </span>
                          <span className="text-[10px] font-bold text-gray-500 block">
                            {evt.dateBadge.year}
                          </span>
                        </div>

                        {/* Title and Event Specs */}
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-md ${
                                isGrandFinale
                                  ? 'bg-amber-400 text-amber-950 font-black'
                                  : 'bg-[#991B1B] text-white'
                              }`}
                            >
                              {evt.districtCode}
                            </span>
                            <span
                              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                                isGrandFinale
                                  ? 'bg-white/20 text-amber-200'
                                  : 'bg-amber-100 text-amber-900 border border-amber-200'
                              }`}
                            >
                              {evt.category}
                            </span>
                            <span className="text-xs text-gray-500 font-medium">
                              • {evt.zone}
                            </span>
                            <span
                              className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                                isOpen
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : isGrandFinale
                                  ? 'bg-yellow-400 text-yellow-950 font-black'
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {evt.status}
                            </span>
                          </div>

                          <h3
                            className={`text-xl sm:text-2xl font-black font-serif tracking-tight leading-snug ${
                              isGrandFinale ? 'text-white' : 'text-thezar-charcoal group-hover:text-[#991B1B] transition-colors'
                            }`}
                          >
                            {evt.title}
                          </h3>

                          {/* Address & Timings */}
                          <div
                            className={`grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-6 text-xs ${
                              isGrandFinale ? 'text-gray-300' : 'text-gray-600'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <Building2 className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                              <span className="font-semibold">{evt.venue}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                              <span>
                                {evt.time} <span className="text-amber-700 font-bold">({evt.reportingTime})</span>
                              </span>
                            </div>
                            <div className="flex items-center gap-2 sm:col-span-2">
                              <MapPin className="w-3.5 h-3.5 text-[#991B1B] flex-shrink-0" />
                              <span className="text-gray-500">{evt.address}</span>
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Right: Actions */}
                      <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 w-full lg:w-56 flex-shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-gray-100">
                        <Link
                          href="/contestant/register"
                          className={`w-full py-3 px-6 rounded-xl text-xs font-bold uppercase tracking-wider text-center shadow-md transition-all flex items-center justify-center gap-2 ${
                            isGrandFinale
                              ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-amber-950 hover:brightness-110 font-black'
                              : 'bg-[#991B1B] hover:bg-[#B91C1C] text-white hover:shadow-red-900/20'
                          }`}
                        >
                          <span>Register For Stage</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>

                        <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{evt.spotsLeft}</span>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 3: AUDITION DAY PROTOCOL – 4 STAGE PROCESS */}
        {/* =================================================================== */}
        <section className="relative py-16 sm:py-24 pb-20 sm:pb-36 bg-[#0E0204] text-white w-full max-w-full px-3.5 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 border-t border-amber-500/30 overflow-hidden">
          <div className="space-y-12 sm:space-y-16 max-w-full">
            
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-serif font-black uppercase tracking-[0.28em] text-amber-400">
                AUDITION DAY PROTOCOL
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-serif text-white tracking-tight">
                What To Expect On Stage Day
              </h2>
              <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-2" />
              <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto pt-2">
                Standardized, transparent procedures followed at all 38 district auditorium stages.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Step 1 */}
              <div className="p-7 rounded-3xl bg-white/5 border border-amber-400/30 backdrop-blur-md space-y-4 hover:border-amber-400 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-600 to-yellow-400 p-0.5 flex items-center justify-center shadow-md">
                  <div className="w-full h-full rounded-2xl bg-[#0E0204] flex items-center justify-center">
                    <QrCode className="w-6 h-6 text-amber-400" />
                  </div>
                </div>
                <div className="text-amber-400 font-mono text-xs font-bold">STEP 01 • 08:15 AM</div>
                <h3 className="text-lg font-serif font-bold text-white">Digital Gate Pass Scan</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Present your approved QR pass on your smartphone. The admissions team scans and generates your contestant stage badge.
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-7 rounded-3xl bg-white/5 border border-amber-400/30 backdrop-blur-md space-y-4 hover:border-amber-400 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-600 to-yellow-400 p-0.5 flex items-center justify-center shadow-md">
                  <div className="w-full h-full rounded-2xl bg-[#0E0204] flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-amber-400" />
                  </div>
                </div>
                <div className="text-amber-400 font-mono text-xs font-bold">STEP 02 • 09:00 AM</div>
                <h3 className="text-lg font-serif font-bold text-white">Live Station Allocation</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Receive your assigned live cooking station number, induction/gas range, safety apron, and standard prep cookware.
                </p>
              </div>

              {/* Step 3 */}
              <div className="p-7 rounded-3xl bg-white/5 border border-amber-400/30 backdrop-blur-md space-y-4 hover:border-amber-400 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-600 to-yellow-400 p-0.5 flex items-center justify-center shadow-md">
                  <div className="w-full h-full rounded-2xl bg-[#0E0204] flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-amber-400" />
                  </div>
                </div>
                <div className="text-amber-400 font-mono text-xs font-bold">STEP 03 • 10:30 AM</div>
                <h3 className="text-lg font-serif font-bold text-white">Live Jury Performance</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Perform before master judges. Scoring rubrics evaluate technical mastery, authentic Tamil cultural expression, and presentation.
                </p>
              </div>

              {/* Step 4 */}
              <div className="p-7 rounded-3xl bg-white/5 border border-amber-400/30 backdrop-blur-md space-y-4 hover:border-amber-400 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-600 to-yellow-400 p-0.5 flex items-center justify-center shadow-md">
                  <div className="w-full h-full rounded-2xl bg-[#0E0204] flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-amber-400" />
                  </div>
                </div>
                <div className="text-amber-400 font-mono text-xs font-bold">STEP 04 • 05:00 PM</div>
                <h3 className="text-lg font-serif font-bold text-white">Cryptographic Score Lock</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Judge scorecards are finalized digitally with hash verification. District champions advance directly to the Chennai Finale.
                </p>
              </div>

            </div>

          </div>

          {/* Smooth Organic Wave Divider (Transition to Ivory FAQ / Packing Section) */}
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
        {/* SECTION 4: PACKING CHECKLIST & VENUE ASSISTANCE (IVORY) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 bg-[#FAF8F5] text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 border-t border-amber-200/40">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            
            {/* Checklist */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300/60 text-[#991B1B] text-xs font-bold font-serif uppercase tracking-wider">
                <FileText className="w-3.5 h-3.5 text-amber-700" />
                CONTESTANT ESSENTIALS
              </div>

              <h2 className="text-3xl sm:text-4xl font-black font-serif text-[#1A0508] leading-tight">
                What to Bring to the District Arena
              </h2>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-amber-200/80 shadow-2xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-[#1A0508]">Digital QR Admission Pass</h4>
                    <p className="text-xs text-gray-600">Saved on your phone or printed from your contestant dashboard.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-amber-200/80 shadow-2xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-[#1A0508]">Government ID Proof</h4>
                    <p className="text-xs text-gray-600">Aadhaar, Voter ID, or Student School Card verifying Tamil Nadu residency.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-amber-200/80 shadow-2xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-[#1A0508]">Signature Spices &amp; Specialty Cookware</h4>
                    <p className="text-xs text-gray-600">Your signature secret spices, chef knives, traditional mud pots or heirloom cookware, and fresh raw ingredients.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Assistance Card */}
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-white via-amber-50/50 to-white border-2 border-amber-300 shadow-md space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-400 flex items-center justify-center text-[#991B1B]">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-black text-xl text-[#991B1B]">District Venue Helpdesk</h3>
                  <span className="text-xs text-gray-500 font-medium">Available 24/7 during audition weeks</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Need venue directions, parking arrangements, or special accessibility assistance? Our local coordinator
                desk in Tirunelveli and respective districts will assist you immediately.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="tel:+919944704699"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#991B1B] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call +91 99447 04699</span>
                </a>

                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-amber-300 text-gray-800 hover:text-[#991B1B] hover:border-[#991B1B] text-xs font-bold uppercase tracking-wider shadow-2xs transition-all text-center"
                >
                  Contact Secretariat →
                </Link>
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
