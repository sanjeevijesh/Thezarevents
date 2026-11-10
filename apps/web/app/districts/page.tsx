'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { InteractiveCulinaryArtifact } from '@/components/InteractiveCookingToys';
import {
  MapPin,
  Search,
  ChevronRight,
  Sparkles,
  Building2,
  Crown,
  ShieldCheck,
  Compass,
  ArrowRight,
} from 'lucide-react';
import { TAMIL_NADU_DISTRICTS } from '@thezar/shared';

export default function DistrictsPage() {
  const [search, setSearch] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>('ALL');

  const filteredDistricts = TAMIL_NADU_DISTRICTS.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.code.toLowerCase().includes(search.toLowerCase()) ||
      d.headquarters.toLowerCase().includes(search.toLowerCase());
    const matchesZone = selectedZone === 'ALL' || d.zone === selectedZone;
    return matchesSearch && matchesZone;
  });

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#0A0204] text-white w-full max-w-full">
        {/* =================================================================== */}
        {/* SECTION 1: ROYAL CINEMATIC DISTRICTS HERO WITH STATE MAP BG */}
        {/* =================================================================== */}
        <section className="relative pt-16 sm:pt-28 pb-28 sm:pb-40 overflow-hidden bg-[#0A0204] text-white w-full max-w-full">
          {/* Majestic Tamil Nadu Twilight Constellation Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/districts-hero.jpg"
              alt="Tamil Nadu Statewide Arenas and Districts Network"
              className="w-full h-full object-cover object-center brightness-[0.40] contrast-[1.14]"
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
                <span className="font-bold text-amber-200">STATEWIDE REPRESENTATION</span>
                <span className="text-amber-400/50">•</span>
                <span className="text-gray-200 font-sans text-xs tracking-wider font-semibold">ALL 38 DISTRICTS</span>
                <span className="hidden sm:inline text-amber-400/50">•</span>
                <span className="hidden sm:inline text-amber-300 font-serif">பாரம்பரிய சமையல்</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black font-serif tracking-tight text-white leading-tight uppercase">
                ALL 38 DISTRICTS OF TAMIL NADU <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 font-heading">
                  STATEWIDE CULINARY NETWORK
                </span>
              </h1>

              <div className="flex items-center justify-center gap-3 pt-1">
                <div className="h-[1.5px] w-16 bg-gradient-to-r from-transparent to-amber-400" />
                <Crown className="w-4 h-4 text-amber-400" />
                <div className="h-[1.5px] w-16 bg-gradient-to-l from-transparent to-amber-400" />
              </div>

              <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed font-sans">
                From Kanniyakumari in the south to Tiruvallur in the north. Explore your home district culinary arena, regional cuisine specialties, assigned venues, and audition registration dates.
              </p>

              {/* Interactive Regional Culinary Showcase */}
              <div className="flex items-center justify-center gap-6 sm:gap-12 pt-3 pb-1">
                <InteractiveCulinaryArtifact type="pot" size="sm" />
                <InteractiveCulinaryArtifact type="tawa" size="sm" />
              </div>
            </div>

            {/* 4 Hero Highlight Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto pt-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-amber-400/25 backdrop-blur-md text-center space-y-1 hover:border-amber-400/50 transition-all">
                <div className="text-2xl sm:text-3xl font-black font-serif text-amber-300">38</div>
                <div className="text-[10px] sm:text-xs font-bold text-gray-300 uppercase tracking-wider">Districts Represented</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-amber-400/25 backdrop-blur-md text-center space-y-1 hover:border-amber-400/50 transition-all">
                <div className="text-2xl sm:text-3xl font-black font-serif text-amber-300">4 ZONES</div>
                <div className="text-[10px] sm:text-xs font-bold text-gray-300 uppercase tracking-wider">South • West • Central • North</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-amber-400/25 backdrop-blur-md text-center space-y-1 hover:border-amber-400/50 transition-all">
                <div className="text-2xl sm:text-3xl font-black font-serif text-amber-300">TVL</div>
                <div className="text-[10px] sm:text-xs font-bold text-gray-300 uppercase tracking-wider">Pilot District Arena</div>
              </div>
              <div className="p-4 rounded-2xl bg-gradient-to-r from-red-950/60 via-amber-950/60 to-red-950/60 border border-amber-400/40 backdrop-blur-md text-center space-y-1">
                <div className="text-2xl sm:text-3xl font-black font-serif text-yellow-300">CHENNAI</div>
                <div className="text-[10px] sm:text-xs font-bold text-amber-200 uppercase tracking-wider">Mega Grand Finale Dome</div>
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
        {/* SECTION 2: LUXURY IVORY DISTRICT EXPLORER & INTERACTIVE SEARCH */}
        {/* =================================================================== */}
        <section className="relative py-14 sm:py-24 pb-20 sm:pb-36 bg-[#FAF8F5] text-[#1A0508] w-full max-w-full px-3.5 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 border-t border-amber-200/40 overflow-hidden">
          <div className="space-y-8 sm:space-y-12 max-w-full">
            
            {/* Filter and Search Control Bar */}
            <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-white border border-amber-200/80 shadow-md space-y-4 sm:space-y-5 max-w-full overflow-hidden">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
                
                {/* Search Box */}
                <div className="relative flex-1 min-w-0">
                  <Search className="w-4 h-4 text-amber-700 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by district name, code (e.g. TVL, CHE, MDU), or HQ..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 text-xs sm:text-sm rounded-xl sm:rounded-2xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200/60 bg-[#FAF8F5]/60 min-h-[44px]"
                  />
                </div>

                {/* Zone Selector Chips (w-full min-w-0 max-w-full to prevent flex expansion) */}
                <div className="w-full md:w-auto min-w-0 max-w-full flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {['ALL', 'South', 'North', 'West', 'Central'].map((zone) => (
                    <button
                      key={zone}
                      onClick={() => setSelectedZone(zone)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex-shrink-0 cursor-pointer ${
                        selectedZone === zone
                          ? 'bg-[#991B1B] text-white shadow-sm font-black'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {zone === 'ALL' ? 'All 38 Districts' : `${zone} Zone`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status helper */}
              <div className="flex items-center justify-between text-xs text-gray-500 pt-1 border-t border-gray-100">
                <span>Showing <strong>{filteredDistricts.length}</strong> of 38 Districts</span>
                <span className="text-[11px] text-amber-800 font-semibold">Click any district to view assigned arena &amp; fixtures</span>
              </div>
            </div>

            {/* Districts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {filteredDistricts.map((district) => {
                const isPilot = district.code === 'TVL';
                const isChennai = district.code === 'CHE';

                return (
                  <Link
                    key={district.code}
                    href={`/districts/${district.slug}`}
                    className={`p-6 rounded-3xl border transition-all flex flex-col justify-between group relative overflow-hidden ${
                      isPilot
                        ? 'bg-gradient-to-br from-amber-50 via-white to-amber-100/60 border-amber-400 shadow-md hover:shadow-gold-glow'
                        : isChennai
                        ? 'bg-gradient-to-br from-red-50 via-white to-rose-100/60 border-rose-300 shadow-sm hover:shadow-md'
                        : 'bg-white border-amber-200/80 shadow-2xs hover:border-[#991B1B]/40 hover:shadow-md'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
                            isPilot
                              ? 'bg-amber-600 text-white font-black'
                              : isChennai
                              ? 'bg-[#991B1B] text-white font-black'
                              : 'bg-thezar-charcoal text-amber-300'
                          }`}
                        >
                          {district.code}
                        </span>

                        {isPilot && (
                          <span className="text-[10px] font-black text-amber-900 bg-amber-300/80 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-amber-900" /> Pilot Arena
                          </span>
                        )}

                        {isChennai && (
                          <span className="text-[10px] font-black text-white bg-[#991B1B] px-2.5 py-0.5 rounded-full">
                            ★ Grand Finale Dome
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-bold text-[#1A0508] text-xl font-serif group-hover:text-[#991B1B] transition-colors">
                          {district.name}
                        </h3>
                        <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-1 font-sans">
                          <Building2 className="w-3.5 h-3.5 text-amber-600" />
                          HQ: {district.headquarters}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100/80 flex items-center justify-between text-xs mt-4">
                      <span className="text-gray-400 font-medium">{district.zone} Zone</span>
                      <span className="font-bold text-[#991B1B] group-hover:translate-x-1.5 transition-transform flex items-center gap-1">
                        View Arena <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
