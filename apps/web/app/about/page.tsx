import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { InteractiveCulinaryArtifact } from '@/components/InteractiveCookingToys';
import {
  Trophy,
  Target,
  MapPin,
  Award,
  CheckCircle,
  Star,
  Users,
  Video,
  UserCheck,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Utensils,
  Music,
  Activity,
  Flame,
  Scale,
  Building,
  HelpCircle,
  Eye,
  FileBadge,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { TAMIL_NADU_DISTRICTS } from '@thezar/shared';

export default function AboutPage() {
  const zones = [
    {
      name: 'South Zone',
      lead: 'Tirunelveli (Active Pilot)',
      districts: ['Tirunelveli', 'Madurai', 'Kanyakumari', 'Thoothukudi', 'Tenkasi', 'Virudhunagar', 'Dindigul', 'Theni', 'Ramanathapuram', 'Sivaganga'],
      accent: 'border-amber-400/50 bg-amber-50/50',
    },
    {
      name: 'North Zone',
      lead: 'Chennai (Grand Finale Host)',
      districts: ['Chennai', 'Chengalpattu', 'Kanchipuram', 'Tiruvallur', 'Vellore', 'Ranipet', 'Tirupathur', 'Tiruvannamalai', 'Viluppuram'],
      accent: 'border-rose-400/50 bg-rose-50/50',
    },
    {
      name: 'West Zone',
      lead: 'Coimbatore & Kongu Belt',
      districts: ['Coimbatore', 'Tiruppur', 'Erode', 'Salem', 'Namakkal', 'Nilgiris', 'Dharmapuri', 'Krishnagiri'],
      accent: 'border-emerald-400/50 bg-emerald-50/50',
    },
    {
      name: 'Central Zone',
      lead: 'Tiruchirappalli & Delta Region',
      districts: ['Tiruchirappalli', 'Thanjavur', 'Tiruvarur', 'Nagapattinam', 'Mayiladuthurai', 'Pudukkottai', 'Karur', 'Perambalur', 'Ariyalur', 'Cuddalore', 'Kallakurichi'],
      accent: 'border-sky-400/50 bg-sky-50/50',
    },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#0A0204] text-white w-full max-w-full">
        {/* =================================================================== */}
        {/* SECTION 1: CINEMATIC ROYAL VELVET HERO WITH AWARDS GALA STAGE BG */}
        {/* =================================================================== */}
        <section className="relative py-28 sm:py-36 w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 border-b border-thezar-gold/30 overflow-hidden bg-[#0A0204]">
          {/* Opulent Royal Awards Gala Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/about-hero.jpg"
              alt="Thezar Royal State Awards Gala Stage"
              className="w-full h-full object-cover object-center brightness-[0.38] contrast-[1.15]"
            />
            {/* Cinematic Radial & Linear Vignettes */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0204] via-[#0A0204]/60 to-[#0A0204]/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0204]/85 via-transparent to-[#0A0204]/85" />
          </div>

          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-thezar-crimson/30 rounded-full blur-[150px] pointer-events-none z-1" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-thezar-gold/15 rounded-full blur-[90px] pointer-events-none z-1" />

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

          <div className="relative max-w-5xl mx-auto text-center space-y-8 z-10">
            {/* Centerpiece 3D Medallion Logo */}
            <div className="inline-block relative group">
              <div
                className="w-28 h-28 sm:w-36 sm:h-36 mx-auto rounded-full p-1 bg-gradient-to-tr from-thezar-gold-dark via-thezar-gold-bright to-amber-200 shadow-gold-glow-lg group-hover:scale-105 transition-transform duration-500 overflow-hidden"
                style={{ maxWidth: '144px', maxHeight: '144px' }}
              >
                <img
                  src="/logo.png"
                  alt="THEZAR EVENTS"
                  width={144}
                  height={144}
                  className="w-full h-full object-cover rounded-full"
                  style={{ width: '100%', height: '100%', maxWidth: '100%', maxHeight: '100%', display: 'block' }}
                />
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-0.5 rounded-full bg-[#1A0307] border border-thezar-gold/50 text-[10px] sm:text-xs font-black tracking-widest text-thezar-gold uppercase font-serif shadow-xl whitespace-nowrap">
                OFFICIAL COMPETITION CHARTER
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-thezar-gold bg-thezar-crimson-dark/80 px-4 py-1.5 rounded-full border border-thezar-gold/30 font-serif">
                Royal Heritage & Statewide Vision
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading text-white tracking-tight leading-tight">
                The Cultural Crown of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-thezar-gold-bright to-amber-300">
                  Tamil Nadu
                </span>
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-transparent via-thezar-gold to-transparent mx-auto" />
              <p className="text-gray-300 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed pt-2">
                THEZAR சமையல் திருவிழா (Thezar Culinary League) is Tamil Nadu&apos;s definitive 38-district grand cooking championship.
                Spanning all 38 districts from Kanniyakumari to Chennai, we celebrate authentic home cooks, parambariya samayal masters,
                regional spice custodians, and grassroots culinary geniuses on one prestigious state stage.
              </p>

              {/* Statewide Interactive Culinary Heritage Showcase */}
              <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-4 pb-2">
                <InteractiveCulinaryArtifact type="cooker" size="sm" />
                <InteractiveCulinaryArtifact type="tawa" size="sm" />
                <InteractiveCulinaryArtifact type="pot" size="sm" />
                <InteractiveCulinaryArtifact type="ladle" size="sm" />
              </div>
            </div>

            {/* Season Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6">
              <div className="luxury-card p-5 rounded-2xl text-center space-y-1">
                <span className="text-2xl sm:text-4xl font-black font-heading text-thezar-gold">38</span>
                <p className="text-[11px] sm:text-xs text-gray-300 font-semibold tracking-wider uppercase">
                  மாவட்ட சமையல் களம்
                </p>
              </div>
              <div className="luxury-card p-5 rounded-2xl text-center space-y-1">
                <span className="text-2xl sm:text-4xl font-black font-heading text-thezar-gold">4</span>
                <p className="text-[11px] sm:text-xs text-gray-300 font-semibold tracking-wider uppercase">
                  அறுசுவை பிரிவுகள் (Tracks)
                </p>
              </div>
              <div className="luxury-card p-5 rounded-2xl text-center space-y-1">
                <span className="text-2xl sm:text-4xl font-black font-heading text-thezar-gold">₹1.5 Cr+</span>
                <p className="text-[11px] sm:text-xs text-gray-300 font-semibold tracking-wider uppercase">
                  Total Rewards Pool
                </p>
              </div>
              <div className="luxury-card p-5 rounded-2xl text-center space-y-1">
                <span className="text-2xl sm:text-4xl font-black font-heading text-thezar-gold">1</span>
                <p className="text-[11px] sm:text-xs text-gray-300 font-semibold tracking-wider uppercase">
                  Grand House Prize
                </p>
              </div>
            </div>
          </div>

          {/* Smooth Organic Wave Divider (Transition to White Section 2) */}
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
        {/* SECTION 2: THE 3-STEP JOURNEY (EXACT REFERENCE DESIGN IN PURE WHITE) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 bg-white text-[#111827] px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Subtle watermark in background */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 select-none pointer-events-none text-[120px] sm:text-[180px] font-black font-heading text-gray-50/70 tracking-widest whitespace-nowrap">
            STEPS
          </div>

          <div className="relative max-w-6xl mx-auto space-y-16 z-10">
            {/* Header */}
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#991B1B]">
                <span>SIMPLE 3-STEP JOURNEY</span>
                <span className="w-8 h-[2px] bg-[#991B1B]" />
              </div>
              <h2 className="text-3xl sm:text-5xl font-black font-heading text-[#111827] tracking-tight">
                HOW THEZAR <span className="text-[#991B1B]">WORKS</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto">
                No confusion or delays. Just fast, simple and transparent talent selection.
              </p>
            </div>

            {/* Split Grid: Left Champion Photo Card, Right 3 Connected Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Column: Visual Champion Stage Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white ring-1 ring-gray-200 group">
                  {/* High Definition Stage Celebration Visual */}
                  <img
                    src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop"
                    alt="Thezar Talent Competition Champion Celebration"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Stage Lighting & Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  {/* Stage Glow Accents */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/40 text-[10px] font-bold text-amber-300 uppercase tracking-widest flex items-center gap-1.5 shadow-lg">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" /> LIVE STAGE ARENA
                  </div>

                  {/* Lower Overlay Card Content */}
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                    <span className="text-[11px] uppercase tracking-widest font-bold text-amber-300 font-serif">
                      CONGRATULATIONS
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-white leading-snug">
                      Your Moment in the Spotlight
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      Every round is judged fairly before live audiences and telecast cameras.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: 3 Connected Vertical Steps */}
              <div className="lg:col-span-7 space-y-10 pl-0 lg:pl-4">
                <div className="relative space-y-8 before:absolute before:left-[23px] before:top-4 before:bottom-4 before:w-0.5 before:bg-gray-200">
                  {/* Step 1 */}
                  <div className="relative flex items-start gap-5 group">
                    <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#ECFDF5] border border-emerald-200 text-[#059669] flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5 pt-0.5">
                      <h3 className="text-lg sm:text-xl font-bold font-heading text-[#111827]">
                        Select District & Register
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-lg">
                        Choose your district arena (e.g. Tirunelveli Traditional Cooking, Chettinad, or Biryani Feast)
                        &amp; generate your verified digital admission pass.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative flex items-start gap-5 group">
                    <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#F0F9FF] border border-sky-200 text-[#0284C7] flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
                      <Video className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5 pt-0.5">
                      <h3 className="text-lg sm:text-xl font-bold font-heading text-[#111827]">
                        Submit 60-Sec Video Reel
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-lg">
                        Record &amp; upload a short video reel showing your talent for district jury evaluation
                        &amp; shortlisting.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative flex items-start gap-5 group">
                    <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#FEF3C7] border border-amber-200 text-[#D97706] flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5 pt-0.5">
                      <h3 className="text-lg sm:text-xl font-bold font-heading text-[#111827]">
                        Face-to-Face Live Stage
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-lg">
                        Perform live before grand judges &amp; audience at your district auditorium and advance
                        to Chennai Finals!
                      </p>
                    </div>
                  </div>
                </div>

                {/* Primary CTA Button */}
                <div className="pt-4 pl-0 sm:pl-16">
                  <Link
                    href="/contestant/register"
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs sm:text-sm font-bold tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 group"
                  >
                    <span>Register &amp; Get Digital Pass</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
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
        {/* SECTION 3: FOUNDING PHILOSOPHY & CULTURAL MISSION (DARK) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-thezar-gold text-xs font-bold uppercase tracking-[0.25em] font-serif">
              Founding Mandate
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
              Why THEZAR Was Created
            </h2>
            <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-thezar-gold to-transparent mx-auto mt-2" />
            <p className="text-xs sm:text-sm text-gray-400 max-w-2xl mx-auto pt-2 leading-relaxed">
              Tamil Nadu is home to a rich millennium of artistic excellence, but talent in district towns
              has historically faced logistical, financial, and access hurdles. THEZAR bridges this gap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Column 1: The Problem */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#140306] border border-red-900/40 space-y-6">
              <div className="w-12 h-12 rounded-xl bg-red-950/80 border border-red-800/40 flex items-center justify-center text-red-400">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-heading text-white">
                The Grassroots Disadvantage
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Traditional entertainment auditions often require traveling to metropolitan centers, standing in
                chaotic queues without appointment schedules, facing opaque judge criteria, and having zero recourse
                for verified scoring. Countless master home cooks, traditional recipe keepers, and culinary talents remain undiscovered.
              </p>
              <ul className="space-y-3 text-xs text-gray-400 border-t border-red-900/30 pt-4">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">✕</span> No decentralized district audition hubs
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">✕</span> Unaudited, subjective judging decisions
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">✕</span> Paper-based registration and lost submissions
                </li>
              </ul>
            </div>

            {/* Column 2: The Solution */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#1A0307] border border-thezar-gold/40 shadow-gold-glow space-y-6">
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-heading text-white">
                The THEZAR Paradigm
              </h3>
              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                THEZAR decentralizes the competition infrastructure. With dedicated local coordinators in each
                of the 38 districts, paperless digital QR token admission, independent sealed jury scoring rubrics,
                and statewide live leaderboards, every single contestant receives royal dignity and absolute fair play.
              </p>
              <ul className="space-y-3 text-xs text-amber-200/90 border-t border-thezar-gold/30 pt-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-thezar-gold flex-shrink-0 mt-0.5" /> 38 District Arenas with local coordinators
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-thezar-gold flex-shrink-0 mt-0.5" /> Weighted multi-criteria scorecards with sealed locks
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-thezar-gold flex-shrink-0 mt-0.5" /> Life-changing Grand House reward for the Chennai Champion
                </li>
              </ul>
            </div>
          </div>

          {/* Smooth Organic Wave Divider (Transition to White Section 4) */}
          <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
            <svg
              className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-28 text-[#FCFAF6]"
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
        {/* SECTION 4: THE 4 TALENT DISCIPLINES (LUXURY PEARL WHITE) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 bg-[#FCFAF6] text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20">
          <div className="w-full space-y-16">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-thezar-crimson-light text-xs font-bold uppercase tracking-[0.25em] font-serif">
                நான்கு சமையல் கலை தூண்கள் • FOUR CULINARY PILLARS
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-heading text-[#1A0508]">
                மாநில சமையல் போட்டி பிரிவுகள்
              </h2>
              <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-thezar-gold to-transparent mx-auto mt-2" />
              <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto pt-2">
                தமிழ்நாட்டின் பாரம்பரிய சுவை, பிராந்திய மசாலாக்கள் மற்றும் ஆரோக்கிய உணவுகளை போற்றும் 4 பிரதான பிரிவுகள்.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Category 1: Traditional Heritage Cooking */}
              <div className="p-7 rounded-2xl bg-white border border-thezar-gold/30 shadow-md flex flex-col justify-between space-y-5 hover:border-thezar-gold hover:shadow-xl transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <InteractiveCulinaryArtifact type="pot" size="sm" />
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-thezar-crimson-dark bg-thezar-gold/20 px-3 py-1 rounded-full border border-thezar-gold/40">
                      பைலட் • TVL
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-heading text-[#1A0508]">
                    பாரம்பரிய நாட்டு சமையல்
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    மண்பானை சமையல், பாட்டி வைத்திய பாரம்பரிய செய்முறைகள், கிராமத்து அசல் நாட்டு சுவை மற்றும் கைமணங்கள்.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-gray-500">சுவை &amp; பாரம்பரியம்</span>
                  <Link href="/competitions/cooking" className="text-xs font-bold text-thezar-crimson-dark hover:underline">
                    விதிகள் →
                  </Link>
                </div>
              </div>

              {/* Category 2: Chettinad & Regional Delicacies */}
              <div className="p-7 rounded-2xl bg-white border border-thezar-gold/30 shadow-md flex flex-col justify-between space-y-5 hover:border-thezar-gold hover:shadow-xl transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <InteractiveCulinaryArtifact type="tawa" size="sm" />
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-thezar-crimson-dark bg-thezar-gold/20 px-3 py-1 rounded-full border border-thezar-gold/40">
                      சுவை சரித்திரம்
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-heading text-[#1A0508]">
                    செட்டிநாடு &amp; கொங்கு ஸ்பெஷல்
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    அம்மிக்கல்லில் அரைத்த நறுமண மசாலாக்கள், செட்டிநாட்டு காரக்குழம்புகள், கொங்கு நாட்டு கோழி மற்றும் மதுரை கறி விருந்து.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-gray-500">மசாலா பக்குவம்</span>
                  <Link href="/competitions/cooking" className="text-xs font-bold text-thezar-crimson-dark hover:underline">
                    விதிகள் →
                  </Link>
                </div>
              </div>

              {/* Category 3: Grand Festive Feast & Biryani */}
              <div className="p-7 rounded-2xl bg-white border border-thezar-gold/30 shadow-md flex flex-col justify-between space-y-5 hover:border-thezar-gold hover:shadow-xl transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <InteractiveCulinaryArtifact type="cooker" size="sm" />
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-thezar-crimson-dark bg-thezar-gold/20 px-3 py-1 rounded-full border border-thezar-gold/40">
                      அறுசுவை மேடை
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-heading text-[#1A0508]">
                    அறுசுவை விருந்து &amp; பிரியாணி
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    வாழை இலை திருமண விருந்து, திண்டுக்கல் &amp; ஆம்பூர் சீரக சம்பா பிரியாணி மற்றும் சோழ மண்டல அரச விருந்துகள்.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-gray-500">பரிமாறும் நேர்த்தி</span>
                  <Link href="/competitions/cooking" className="text-xs font-bold text-thezar-crimson-dark hover:underline">
                    விதிகள் →
                  </Link>
                </div>
              </div>

              {/* Category 4: Millets, Wellness & Championship */}
              <div className="p-7 rounded-2xl bg-white border border-thezar-gold/30 shadow-md flex flex-col justify-between space-y-5 hover:border-thezar-gold hover:shadow-xl transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <InteractiveCulinaryArtifact type="ladle" size="sm" />
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-thezar-crimson-dark bg-thezar-gold/20 px-3 py-1 rounded-full border border-thezar-gold/40">
                      மாநில கோப்பை
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-heading text-[#1A0508]">
                    சிறு தானியங்கள் &amp; பலகாரங்கள்
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    கம்பு, கேழ்வரகு, தினை ஆரோக்கிய உணவுகள் மற்றும் நெல்லை அல்வா, அதிரசம், பணியாரம் போன்ற பாரம்பரிய இனிப்புகள்.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-gray-500">சத்து &amp; சுகாதாரம்</span>
                  <Link href="/competitions/cooking" className="text-xs font-bold text-thezar-crimson-dark hover:underline">
                    விதிகள் →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Smooth Organic Wave Divider (Transition to Dark Section 5) */}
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
        {/* SECTION 5: AUDIT-GRADE GOVERNANCE & FAIR PLAY (DARK) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-thezar-gold text-xs font-bold uppercase tracking-[0.25em] font-serif">
              Fair Play Guarantee
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
              Institutional Governance
            </h2>
            <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-thezar-gold to-transparent mx-auto mt-2" />
            <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto pt-2">
              Every score, qualification, and advancement decision is sealed cryptographically and audited.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="luxury-card p-8 rounded-3xl space-y-4">
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-white">Sealed Jury Scorecards</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Jury members submit numerical scores independently via secured digital tablets. Scores are locked
                instantly upon submission and cannot be retroactively altered by any individual judge or organizer.
              </p>
            </div>

            <div className="luxury-card p-8 rounded-3xl space-y-4">
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-white">Deterministic Tie-Breakers</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Ties are resolved via rulebook criteria (such as Primary Taste Harmony or Technical Execution)
                computed by algorithmic code rather than back-room voting, ensuring mathematically verifiable ranking.
              </p>
            </div>

            <div className="luxury-card p-8 rounded-3xl space-y-4">
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-white">Live Operations Control</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Central Event Managers and District Coordinators monitor real-time check-in rates, heat schedules,
                and jury completions via the command center, ensuring events start and conclude precisely on schedule.
              </p>
            </div>
          </div>

          {/* Smooth Organic Wave Divider (Transition to White Section 6) */}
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
        {/* SECTION 6: 4 REGIONAL ZONES ACROSS 38 DISTRICTS (LUXURY PEARL WHITE) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 bg-white text-[#111827] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20">
          <div className="w-full space-y-16">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-gray-200 pb-8">
              <div>
                <span className="text-[#991B1B] text-xs font-bold uppercase tracking-[0.25em] font-serif">
                  Statewide Territory
                </span>
                <h2 className="text-3xl sm:text-5xl font-black font-heading text-[#111827] mt-1">
                  4 Regional Zones • 38 Districts
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-2">
                  Organized into 4 operational zones ensuring equal representation and regional accessibility.
                </p>
              </div>
              <Link
                href="/districts"
                className="px-6 py-3 rounded-xl border-2 border-[#111827] text-[#111827] text-xs font-bold uppercase tracking-wider hover:bg-[#111827] hover:text-white transition-all shadow-sm"
              >
                Browse All 38 District Arenas →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {zones.map((zone) => (
                <div
                  key={zone.name}
                  className={`p-6 rounded-2xl border ${zone.accent} flex flex-col justify-between space-y-4 shadow-sm`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold font-heading text-[#111827]">{zone.name}</h3>
                      <MapPin className="w-4 h-4 text-[#991B1B]" />
                    </div>
                    <span className="inline-block text-[10px] font-bold text-gray-700 bg-white px-2.5 py-0.5 rounded-full border border-gray-200">
                      {zone.lead}
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {zone.districts.map((d) => (
                        <span
                          key={d}
                          className="text-[11px] px-2 py-0.5 bg-white rounded-md text-gray-700 border border-gray-200 font-medium"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-gray-200/60 text-[10px] font-semibold text-gray-500">
                    {zone.districts.length} District Arenas
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Smooth Organic Wave Divider (Transition to Dark Section 7) */}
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
        {/* SECTION 7: GRAND FINALE HOUSE REWARD & LEGAL DISCLOSURE (DARK) */}
        {/* =================================================================== */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-block p-4 rounded-3xl bg-thezar-crimson-dark/80 border border-thezar-gold/40 shadow-gold-glow">
            <Trophy className="w-12 h-12 text-thezar-gold mx-auto" />
          </div>

          <div className="space-y-3">
            <span className="text-thezar-gold text-xs font-bold uppercase tracking-[0.25em] font-serif">
              Chennai State Coronation
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
              The Grand House Prize
            </h2>
            <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-thezar-gold to-transparent mx-auto mt-2" />
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl mx-auto pt-2 leading-relaxed">
              District champions will convene in Chennai for the televised State Grand Finale.
              The ultimate champion stands to be awarded a luxury residential home, celebrating lifelong dedication to their craft.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#140306] border border-thezar-gold/30 text-[11px] sm:text-xs text-amber-200/90 max-w-3xl mx-auto text-left leading-relaxed space-y-2">
            <span className="font-bold text-thezar-gold flex items-center gap-1.5 uppercase tracking-wider text-xs">
              <FileBadge className="w-4 h-4" /> Official Prize Terms &amp; Regulatory Disclosures
            </span>
            <p className="text-gray-300">
              The grand prize residential house reward is subject to official competition eligibility criteria, minimum
              district participation quotas, jury verification, and final regulatory clearances approved by Thezar Events
              management. Taxes, registration duties, and statutory guidelines apply as per Indian state regulations.
            </p>
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 8: ROYAL CALL TO ACTION (MESH) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-32 sm:pb-36 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#1A0307] via-[#0E0204] to-[#0A0204] border-t border-thezar-gold/30 text-center space-y-8">
          <div className="max-w-3xl mx-auto space-y-4 relative z-10">
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
              Step Onto the Stage of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-thezar-gold-bright to-amber-300">
                Tamil Nadu Champions
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
              Whether you are a traditional culinary maestro in Tirunelveli, a Chettinad flavor master, or a festive feast specialist in Madurai,
              your journey begins with a verified digital registration.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contestant/register"
                className="w-full sm:w-auto px-8 py-4 rounded-xl gold-gradient text-thezar-crimson-dark font-black text-xs uppercase tracking-widest shadow-gold-glow hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Register For Season 2026
              </Link>
              <Link
                href="/districts"
                className="w-full sm:w-auto px-8 py-4 rounded-xl border border-thezar-gold/50 text-thezar-gold font-bold text-xs uppercase tracking-widest hover:bg-thezar-gold/10 transition-all flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" /> View All 38 Districts
              </Link>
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
