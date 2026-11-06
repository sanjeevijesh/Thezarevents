import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  Trophy,
  Sparkles,
  MapPin,
  Utensils,
  Music,
  Activity,
  Flame,
  CheckCircle2,
  Calendar,
  Home,
  Users,
  Award,
  ChevronRight,
  ShieldCheck,
  Star,
  Clock,
  Building2,
  HelpCircle,
} from 'lucide-react';
import { TAMIL_NADU_DISTRICTS } from '@thezar/shared';

export default function HomePage() {
  const categories = [
    {
      title: 'Culinary Arts & Cooking',
      slug: 'cooking',
      desc: 'Heritage Tamil culinary artistry, authentic regional spice mastery, and live gastronomy battles.',
      icon: Utensils,
      badge: 'Pilot: Tirunelveli Active',
      stat: 'Preliminary Auditions Open',
    },
    {
      title: 'Dance & Choreography',
      slug: 'dancing',
      desc: 'Classical Bharatanatyam, explosive folk arts (Karakattam, Oyilattam), and contemporary fusion.',
      icon: Activity,
      badge: 'Season 2026',
      stat: 'Solo, Duo & Troupes',
    },
    {
      title: 'Vocal Music & Singing',
      slug: 'singing',
      desc: 'Soulful Carnatic ragas, classic Tamil cinema melodies, and traditional village folk music.',
      icon: Music,
      badge: 'Season 2026',
      stat: 'Acapella & Accompanied',
    },
    {
      title: 'Special Talents & Variety',
      slug: 'special-talents',
      desc: 'Silambam martial arts, classical Nadaswaram/Thavil, mimicry, juggling, and exceptional acts.',
      icon: Flame,
      badge: 'Season 2026',
      stat: 'Traditional Cultural Acts',
    },
  ];

  const journeySteps = [
    { num: 'I', title: 'Register Online', desc: 'Verify your phone via OTP, select your category and district, and submit your application.' },
    { num: 'II', title: 'District Verification', desc: 'Assigned coordinators review your residency proof and category eligibility.' },
    { num: 'III', title: 'Auditions & Heats', desc: 'Scan your digital QR pass at the arena and present your craft before master judges.' },
    { num: 'IV', title: 'District Finals', desc: 'Top scorers battle for the official District Championship title in your zone.' },
    { num: 'V', title: 'Chennai Grand Finale', desc: '38 District Champions convene in Chennai to compete for the Grand Trophy & House Prize.' },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#0A0204] w-full max-w-full overflow-x-hidden">
        {/* =================================================================== */}
        {/* SECTION 1: CINEMATIC LIVE STAGE HERO (MATCHING REFERENCE DESIGN) */}
        {/* =================================================================== */}
        <section className="relative min-h-[88vh] lg:min-h-[92vh] flex items-center overflow-hidden pt-12 sm:pt-16 pb-24 sm:pb-32 lg:pb-36 bg-[#0C0204] text-white">
          {/* Background Live Stage Image & Gradient Vignettes */}
          <div className="absolute inset-0 z-0">
            <img
              src="/hero-performers.jpg"
              alt="Thezar Live Stage Performance"
              className="w-full h-full object-cover object-right lg:object-center brightness-[0.82]"
            />
            {/* Deep left-to-right vignette so left content is 100% crystal legible */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C0204] via-[#0C0204]/95 sm:via-[#0C0204]/85 lg:via-[#0C0204]/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0204] via-transparent to-black/40" />
          </div>

          <div className="relative z-10 w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20">
            <div className="max-w-2xl lg:max-w-3xl space-y-5 sm:space-y-6 text-left">
              {/* Eyebrow with animated live pulse */}
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono font-semibold tracking-[0.2em] uppercase text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                <span>1ST DISTRICT STAGE | TIRUNELVELI | CAROL FIESTA 2026</span>
              </div>

              {/* Main Headline (Exact styling matching reference image) */}
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white uppercase font-heading">
                  STATEWIDE TALENT <br />
                  SHOWCASE <span className="text-[#E11D48] sm:text-[#F43F5E]">PLATFORM</span> <br />
                  CHAMPIONSHIP
                </h1>

                {/* Red Line Divider */}
                <div className="w-12 h-1 bg-[#E11D48] rounded-full" />
              </div>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-xl leading-relaxed font-normal">
                Unleashing &amp; Elevating Extraordinary Talent Across 38 Districts. 1st Live Competition Stage Hosted in Tirunelveli.
              </p>

              {/* 2x2 Feature/Info Pill Grid with Gold Outline Circles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-xl pt-1">
                {/* Item 1 */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-400/80 bg-amber-400/10 flex items-center justify-center flex-shrink-0 text-amber-300 shadow-sm">
                    <Trophy className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">Tirunelveli Stage</h3>
                    <span className="text-[11px] sm:text-xs text-gray-400 block mt-0.5">Dec 12, 2026 • 09:00 AM</span>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-400/80 bg-amber-400/10 flex items-center justify-center flex-shrink-0 text-amber-300 shadow-sm">
                    <MapPin className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">Tirunelveli District</h3>
                    <span className="text-[11px] sm:text-xs text-gray-400 block mt-0.5">District Arena Hall</span>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-400/80 bg-amber-400/10 flex items-center justify-center flex-shrink-0 text-amber-300 shadow-sm">
                    <Users className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">Carol Fiesta Tracks</h3>
                    <span className="text-[11px] sm:text-xs text-gray-400 block mt-0.5">Singing • Choirs • Dance</span>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-400/80 bg-amber-400/10 flex items-center justify-center flex-shrink-0 text-amber-300 shadow-sm">
                    <Sparkles className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">Statewide League</h3>
                    <span className="text-[11px] sm:text-xs text-gray-400 block mt-0.5">Solo &amp; Group Championships</span>
                  </div>
                </div>
              </div>

              {/* Two Pill CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-3">
                <Link
                  href="/contestant/register"
                  className="px-7 sm:px-8 py-3 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider bg-[#991B1B] hover:bg-[#B91C1C] text-white shadow-lg hover:shadow-red-900/30 transition-all flex items-center justify-center gap-2 group"
                >
                  <span>REGISTER NOW</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/events"
                  className="px-7 sm:px-8 py-3 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider border border-white/20 bg-black/40 hover:bg-black/60 text-white transition-all flex items-center justify-center gap-2"
                >
                  EXPLORE EVENTS
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================================== */}
          {/* SMOOTH ORGANIC WAVE DIVIDER (SEAMLESS TRANSITION TO WHITE SECTION) */}
          {/* =================================================================== */}
          <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
            <svg
              className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-28 text-white"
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
        {/* SECTION 2: LUXURY WHITE SECTION – VISION & CORE PILLARS */}
        {/* =================================================================== */}
        <section className="relative py-20 sm:py-24 pb-28 sm:pb-36 bg-white text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20">
          <div className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 text-thezar-crimson-light text-xs font-bold uppercase tracking-[0.2em] font-serif bg-amber-50 px-3.5 py-1.5 rounded-full border border-thezar-gold/30">
                  <Award className="w-4 h-4 text-thezar-gold" />
                  The Cultural Mission
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A0508] font-heading leading-tight">
                  Empowering Grassroots Talent Across Tamil Nadu
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-thezar-gold via-thezar-crimson-light to-transparent" />
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Tamil Nadu possesses centuries of culinary genius, breathtaking classical and folk dance traditions,
                  soul-stirring Carnatic and folk melodies, and ancient martial arts. Too often, talented individuals in
                  district towns never receive the grand statewide spotlight they merit.
                </p>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  <strong className="text-thezar-crimson-dark">THEZAR EVENTS</strong> unites all 38 districts onto one
                  transparent digital competition ecosystem. From independent jury scorecards and sealed evaluations to
                  live control room operations, every contestant steps onto an equal, world-class stage.
                </p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-bold text-thezar-crimson-dark hover:text-thezar-gold transition-colors"
                  >
                    Read full founding vision &amp; team <ChevronRight className="w-4 h-4 text-thezar-gold" />
                  </Link>
                </div>
              </div>

              {/* 4 Feature Cards with Pure White / Pearl & Gold Edges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-thezar-gold/30 shadow-md space-y-3 hover:border-thezar-gold transition-all">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-sm">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1A0508] font-heading text-base">Strict Fair Play</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Judges submit sealed scorecards independently; scores are calculated via weighted rubrics.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-thezar-gold/30 shadow-md space-y-3 hover:border-thezar-gold transition-all">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1A0508] font-heading text-base">All 38 Districts</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Local auditions and verified district coordinators ensure accessible preliminary participation.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-thezar-gold/30 shadow-md space-y-3 hover:border-thezar-gold transition-all">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-sm">
                    <Home className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1A0508] font-heading text-base">Grand House Prize</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    The statewide grand finale champion stands to be awarded a luxury residential home.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-thezar-gold/30 shadow-md space-y-3 hover:border-thezar-gold transition-all">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-sm">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1A0508] font-heading text-base">Digital QR Passes</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Instant check-in via cryptographic QR tokens eliminates paper queues and duplicate entries.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Smooth Organic Wave Divider (Transition to Dark Section 3) */}
          <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
            <svg
              className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-28 text-[#0A0204]"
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
        {/* SECTION 3: ROYAL VELVET CRIMSON GALA – TALENT DISCIPLINES (DARK) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 space-y-14">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-thezar-gold text-xs font-bold uppercase tracking-[0.25em] font-serif">
              Royal Competitions
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white">
              Official Talent Categories
            </h2>
            <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-thezar-gold to-transparent mx-auto mt-2" />
            <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto pt-2">
              Each discipline is governed by expert jury panels, weighted scoring rubrics, and independent score verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.slug}
                  className="luxury-card p-7 rounded-2xl flex flex-col justify-between group relative overflow-hidden"
                >
                  <div className="space-y-4">
                    <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-gold-glow group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-thezar-gold bg-thezar-gold/15 px-3 py-1 rounded-full border border-thezar-gold/30">
                      {cat.badge}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-white group-hover:text-thezar-gold transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{cat.desc}</p>
                  </div>

                  <div className="pt-6 border-t border-gray-800/80 mt-6 flex items-center justify-between">
                    <span className="text-[11px] text-gray-500 font-semibold">{cat.stat}</span>
                    <Link
                      href={`/competitions/${cat.slug}`}
                      className="text-xs font-bold text-thezar-gold hover:underline flex items-center gap-1"
                    >
                      Rules <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Smooth Organic Wave Divider (Transition to White Section 4) */}
          <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
            <svg
              className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-28 text-white"
              viewBox="0 0 1440 120"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,40 C320,105 520,110 740,65 C960,20 1200,85 1440,45 L1440,120 L0,120 Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 4: LUXURY WHITE SECTION – HOW THE COMPETITION WORKS */}
        {/* =================================================================== */}
        <section className="py-24 bg-white text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 border-y border-gray-100">
          <div className="w-full space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-thezar-crimson-light text-xs font-bold uppercase tracking-[0.25em] font-serif">
                The Path To Glory
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#1A0508]">
                How The Competition Works
              </h2>
              <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-thezar-gold to-transparent mx-auto mt-2" />
              <p className="text-xs sm:text-sm text-gray-600">
                A 5-stage progression model connecting neighborhood talents to Tamil Nadu&apos;s biggest state arena.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {journeySteps.map((step) => (
                <div
                  key={step.num}
                  className="p-6 rounded-2xl bg-[#FCFAF6] border border-thezar-gold/30 shadow-md flex flex-col justify-between space-y-4 hover:border-thezar-gold transition-all"
                >
                  <div className="space-y-3">
                    <span className="text-3xl font-black font-heading text-thezar-crimson-light/80 block">
                      {step.num}
                    </span>
                    <h3 className="font-bold text-[#1A0508] text-base font-heading">{step.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 5: LUXURY WHITE SECTION – 38 DISTRICTS EXPLORER */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 bg-[#FAF7F2] text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20">
          <div className="w-full space-y-12">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-gray-200 pb-8">
              <div>
                <span className="text-thezar-crimson-light text-xs font-bold uppercase tracking-[0.25em] font-serif">
                  Statewide Footprint
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#1A0508] mt-1">
                  All 38 Districts of Tamil Nadu
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-2">
                  Every district has local auditions and coordinators, ensuring no talent is left undiscovered.
                </p>
              </div>
              <Link
                href="/districts"
                className="px-6 py-3 rounded-xl border-2 border-thezar-crimson-dark text-thezar-crimson-dark text-xs font-bold uppercase tracking-wider hover:bg-thezar-crimson-dark hover:text-white transition-all shadow-sm"
              >
                Explore All 38 Districts →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9 gap-3">
              {TAMIL_NADU_DISTRICTS.slice(0, 18).map((d) => {
                const isPilot = d.code === 'TVL';
                return (
                  <Link
                    key={d.code}
                    href={`/districts/${d.slug}`}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      isPilot
                        ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-thezar-gold shadow-md font-bold'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-thezar-gold hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-thezar-crimson-dark">{d.code}</span>
                      {isPilot && (
                        <span className="text-[9px] bg-thezar-gold text-thezar-crimson-dark px-1.5 py-0.2 rounded font-black">
                          PILOT
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-semibold mt-1 truncate text-[#1A0508]">{d.name}</div>
                    <div className="text-[10px] text-gray-500">{d.zone} Zone</div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Smooth Organic Wave Divider (Transition to Dark Section 6) */}
          <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
            <svg
              className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-28 text-[#0A0204]"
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
        {/* SECTION 6: GRAND RESIDENTIAL HOUSE PRIZE (ROYAL VELVET DARK & GOLD) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20">
          <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-[#200206] via-[#38040B] to-[#1A0105] text-white shadow-2xl relative overflow-hidden border-2 border-thezar-gold/40">
            <div className="relative z-10 max-w-2xl space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full gold-gradient text-thezar-crimson-dark text-[11px] font-black uppercase tracking-widest shadow-gold-glow">
                Chennai Grand Finale Reward
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-heading leading-tight">
                Win A Luxury <span className="gold-text-gradient">Residential Home</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                The ultimate statewide champion of Thezar 2026 will be awarded an exclusive residential home,
                celebrating unprecedented artistic and culinary excellence on Tamil Nadu’s biggest grand stage.
              </p>
              <div className="p-4 bg-black/60 rounded-xl border border-thezar-gold/20 text-xs text-gray-300 space-y-1">
                <span className="font-bold text-thezar-gold">Official Terms Disclaimer:</span>
                <p className="text-[11px] text-gray-400">
                  The house grand prize is subject to official competition eligibility rules, registration policy,
                  regulatory clearances, and prize terms approved by Thezar Events management.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/contestant/register"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest gold-gradient text-thezar-crimson-dark shadow-gold-glow hover:brightness-110"
                >
                  <Sparkles className="w-4 h-4 text-thezar-crimson-dark" /> Start Your Journey Now
                </Link>
              </div>
            </div>
          </div>

          {/* Smooth Organic Wave Divider (Transition to White FAQ Section 7) */}
          <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
            <svg
              className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-28 text-white"
              viewBox="0 0 1440 120"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,40 C320,105 520,110 740,65 C960,20 1200,85 1440,45 L1440,120 L0,120 Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 7: LUXURY IVORY SECTION – FREQUENTLY ASKED QUESTIONS */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 bg-gradient-to-b from-white via-[#FCFAF7] to-[#FAF8F5] text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 border-t border-amber-200/40">
          <div className="w-full max-w-5xl mx-auto space-y-12">
            
            {/* Section Header with Royal Gold & Crimson Accents */}
            <div className="text-center space-y-2.5">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#B45309] font-serif block">
                TAMIL NADU STATE CHAMPIONSHIP • KNOWLEDGE BASE
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-serif text-thezar-charcoal tracking-tight">
                Frequently Asked <span className="text-[#991B1B]">Questions</span>
              </h2>
              <div className="flex items-center justify-center gap-2 pt-1">
                <div className="h-[1.5px] w-12 bg-gradient-to-r from-transparent to-[#D97706]" />
                <span className="text-amber-500 text-xs">◆</span>
                <div className="h-[1.5px] w-12 bg-gradient-to-l from-transparent to-[#D97706]" />
              </div>
            </div>

            {/* Luxury FAQ Cards Matching the Footer Design Language */}
            <div className="space-y-4">
              
              {/* FAQ 1 */}
              <div className="p-6 rounded-2xl border border-amber-200/80 bg-white/95 shadow-xs hover:border-[#991B1B]/40 hover:shadow-md transition-all space-y-2.5 group">
                <div className="flex items-center gap-3.5">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 p-0.5 shadow-2xs flex items-center justify-center flex-shrink-0">
                    <span className="w-full h-full rounded-full bg-white flex items-center justify-center text-[11px] font-serif font-black text-[#991B1B]">
                      01
                    </span>
                  </span>
                  <h3 className="font-bold text-[#991B1B] text-base font-serif group-hover:text-red-700 transition-colors">
                    Who is eligible to participate in THEZAR 2026?
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-11">
                  Anyone residing in Tamil Nadu meeting the category guidelines (e.g., 14–75 years for Cooking).
                  Minors under 18 require parental/guardian consent submitted easily via the online registration wizard.
                </p>
              </div>

              {/* FAQ 2 */}
              <div className="p-6 rounded-2xl border border-amber-200/80 bg-white/95 shadow-xs hover:border-[#991B1B]/40 hover:shadow-md transition-all space-y-2.5 group">
                <div className="flex items-center gap-3.5">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 p-0.5 shadow-2xs flex items-center justify-center flex-shrink-0">
                    <span className="w-full h-full rounded-full bg-white flex items-center justify-center text-[11px] font-serif font-black text-[#991B1B]">
                      02
                    </span>
                  </span>
                  <h3 className="font-bold text-[#991B1B] text-base font-serif group-hover:text-red-700 transition-colors">
                    Is there an application or entry fee?
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-11">
                  Registration for the inaugural Tirunelveli Cooking Competition pilot is completely free of charge. Future
                  category auditions and district events follow subsidized non-profit community pricing.
                </p>
              </div>

              {/* FAQ 3 */}
              <div className="p-6 rounded-2xl border border-amber-200/80 bg-white/95 shadow-xs hover:border-[#991B1B]/40 hover:shadow-md transition-all space-y-2.5 group">
                <div className="flex items-center gap-3.5">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 p-0.5 shadow-2xs flex items-center justify-center flex-shrink-0">
                    <span className="w-full h-full rounded-full bg-white flex items-center justify-center text-[11px] font-serif font-black text-[#991B1B]">
                      03
                    </span>
                  </span>
                  <h3 className="font-bold text-[#991B1B] text-base font-serif group-hover:text-red-700 transition-colors">
                    How does on-site event check-in work?
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-11">
                  Once your application is verified by your District Coordinator, a verified digital QR pass is generated in your
                  contestant dashboard. Simply present this QR pass at the district arena gates for instant attendance scan.
                </p>
              </div>

              {/* FAQ 4 */}
              <div className="p-6 rounded-2xl border border-amber-200/80 bg-white/95 shadow-xs hover:border-[#991B1B]/40 hover:shadow-md transition-all space-y-2.5 group">
                <div className="flex items-center gap-3.5">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 p-0.5 shadow-2xs flex items-center justify-center flex-shrink-0">
                    <span className="w-full h-full rounded-full bg-white flex items-center justify-center text-[11px] font-serif font-black text-[#991B1B]">
                      04
                    </span>
                  </span>
                  <h3 className="font-bold text-[#991B1B] text-base font-serif group-hover:text-red-700 transition-colors">
                    How are judges appointed and scores locked?
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-11">
                  Master chefs and cultural luminaries evaluate candidates independently across standardized criteria.
                  Once submitted, digital scorecards are locked cryptographically with timestamp verification to guarantee absolute fairness.
                </p>
              </div>

            </div>

            {/* Connecting Pre-Footer Helpdesk Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-50/80 via-white to-amber-50/80 border border-amber-300/70 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <h4 className="font-serif font-bold text-gray-900 text-sm sm:text-base">
                  Have more questions about your district auditions?
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Our Central Secretariat team is active 24/7 to assist participants and guardians.
                </p>
              </div>
              <div className="flex items-center gap-2.5 flex-shrink-0">
                <a
                  href="tel:+919944704699"
                  className="px-4 py-2 rounded-full text-xs font-bold bg-white border border-amber-300 text-gray-800 hover:text-[#991B1B] hover:border-[#991B1B] shadow-2xs transition-all flex items-center gap-1.5"
                >
                  <span>📞 Call Helpdesk</span>
                </a>
                <Link
                  href="/contact"
                  className="px-4 py-2 rounded-full text-xs font-bold bg-[#991B1B] hover:bg-[#B91C1C] text-white shadow-sm transition-all"
                >
                  Contact Desk →
                </Link>
              </div>
            </div>

          </div>

          {/* Smooth Organic Wave Divider (Seamless Transition to Ivory #FAF8F5 Footer) */}
          <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
            <svg
              className="relative block w-full h-10 sm:h-14 md:h-18 text-[#FAF8F5]"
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
      </main>

      <Footer />
    </>
  );
}
