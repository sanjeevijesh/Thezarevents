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
import { InteractiveCulinaryArtifact } from '@/components/InteractiveCookingToys';

export default function HomePage() {
  const categories = [
    {
      title: 'Traditional Heritage Cooking',
      tamilTitle: 'பாரம்பரிய நாட்டு சமையல்',
      slug: 'traditional',
      desc: 'Ancient ancestral recipes, clay pot wood-fire cooking (மண்பானை சமையல்), secret grandmother spice blends, and authentic village flavors.',
      icon: Flame,
      badge: 'Pilot: Tirunelveli Active • நெல்லை ஆடிஷன்',
      stat: 'Authentic Village Recipes',
    },
    {
      title: 'Chettinad & Regional Delicacies',
      tamilTitle: 'செட்டிநாடு & கொங்கு ஸ்பெஷல்',
      slug: 'chettinad-regional',
      desc: 'Stone-ground aromatic spice masalas, rich Chettinad curries, Kongu Nattu Kozhi, and coastal seafood masterpieces.',
      icon: Utensils,
      badge: 'Regional Pride • சுவை சரித்திரம்',
      stat: 'Fresh Ground Spices',
    },
    {
      title: 'Grand Festive Feast & Biryani',
      tamilTitle: 'அறுசுவை விருந்து & பிரியாணி',
      slug: 'virundhu-biryani',
      desc: 'Banana leaf traditional wedding virundhu, royal Chola feasts, legendary Dindigul & Ambur Seeraga Samba biryani creations.',
      icon: Trophy,
      badge: 'Grand Feast • அறுசுவை மேடை',
      stat: 'Royal Banquet Plating',
    },
    {
      title: 'Millets, Wellness & Traditional Sweets',
      tamilTitle: 'சிறு தானியங்கள் & பலகாரங்கள்',
      slug: 'millets-sweets',
      desc: 'Health-giving ancient grains (Kambu, Ragi, Thinai), traditional Tamil sweets (Nellai Halwa, Athirasam, Paniyaram), and nutritious snacks.',
      icon: Sparkles,
      badge: 'Health & Heritage • ஆரோக்கிய உணவு',
      stat: 'Heritage Sweets & Millets',
    },
  ];

  const journeySteps = [
    { num: 'I', title: 'Digital Registration', desc: 'Register with OTP, choose your district and culinary category, and submit your signature dish details.' },
    { num: 'II', title: 'District Review', desc: 'The district secretariat reviews your regional residency and kitchen safety hygiene compliance.' },
    { num: 'III', title: 'Live Cooking Auditions', desc: 'Cook live at your assigned district kitchen workstation before our Master Chef jury.' },
    { num: 'IV', title: 'District Zonal Finals', desc: 'Mystery box ingredient challenges and festive plating decide the District Champion.' },
    { num: 'V', title: 'Chennai Grand Finale', desc: '38 District Champions compete in Chennai for the Golden Ladle (தங்கக் கரண்டி) & Luxury Villa.' },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#0A0204] w-full max-w-full">
        {/* =================================================================== */}
        {/* SECTION 1: CINEMATIC LIVE CULINARY STAGE HERO (TAMIL NADU COOKING) */}
        {/* =================================================================== */}
        <section className="relative min-h-[88vh] lg:min-h-[92vh] flex items-center overflow-hidden pt-12 sm:pt-16 pb-24 sm:pb-32 lg:pb-36 bg-[#0C0204] text-white">
          {/* Background Live Culinary Stage Image & Gradient Vignettes */}
          <div className="absolute inset-0 z-0">
            <img
              src="/cooking-hero-stage.jpg"
              alt="Thezar Royal Tamil Nadu Cooking Competition Arena"
              className="w-full h-full object-cover object-right lg:object-center brightness-[0.85] contrast-[1.08]"
            />
            {/* Deep left-to-right vignette so left content is 100% crystal legible */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C0204] via-[#0C0204]/95 sm:via-[#0C0204]/85 lg:via-[#0C0204]/65 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0204] via-transparent to-black/50" />
          </div>

          <div className="relative z-10 w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
              {/* Left Column: All Hero Headline, Content, Pills & CTAs */}
              <div className="w-full lg:max-w-2xl xl:max-w-3xl space-y-4 sm:space-y-6 text-left">
                {/* Editorial Brand Kicker (Human-Crafted Royal Championship Ribbon) */}
                <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-gradient-to-r from-amber-950/70 via-black/60 to-transparent border-l-2 border-amber-400 shadow-sm text-[11px] sm:text-xs md:text-sm font-serif tracking-[0.15em] sm:tracking-[0.2em] uppercase max-w-full flex-wrap sm:flex-nowrap">
                  <span className="font-bold text-amber-200">TAMIL NADU 2026</span>
                  <span className="text-amber-400/50">•</span>
                  <span className="text-gray-200 font-sans text-xs tracking-wider font-semibold">38 DISTRICT CULINARY LEAGUE</span>
                  <span className="hidden sm:inline text-amber-400/50">•</span>
                  <span className="hidden sm:inline text-amber-300 font-serif">PILOT: TIRUNELVELI</span>
                </div>

                {/* Main Headline */}
                <div className="space-y-2 sm:space-y-3">
                  <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white uppercase font-heading break-words">
                    THE ROYAL TASTE <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 font-heading">
                      OF TAMIL NADU
                    </span> <br />
                    <span className="text-xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-200 font-serif font-bold normal-case tracking-normal block pt-1 break-words">
                      பாரம்பரிய சமையல் பெருவிழா 2026
                    </span>
                  </h1>

                  {/* Golden-Red Line Divider */}
                  <div className="w-16 h-1 bg-gradient-to-r from-[#991B1B] via-amber-400 to-transparent rounded-full" />
                </div>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-xl leading-relaxed font-normal">
                  Discovering Tamil Nadu&apos;s finest home cooks and culinary masters across all 38 districts.
                  Live cooking battles from the Tirunelveli Pilot Arena to the Chennai Grand Finale for the <strong>1 Crore Luxury Villa &amp; Golden Ladle (தங்கக் கரண்டி)</strong>.
                </p>

                {/* 2x2 Feature/Info Pill Grid with Gold Outline Circles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-xl pt-1">
                  {/* Item 1 */}
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-400/80 bg-amber-400/10 flex items-center justify-center flex-shrink-0 text-amber-300 shadow-sm">
                      <Flame className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-300" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">Tirunelveli Pilot Arena</h3>
                      <span className="text-[11px] sm:text-xs text-amber-300/90 block mt-0.5">Feb 20-21, 2026 • 09:00 AM</span>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-400/80 bg-amber-400/10 flex items-center justify-center flex-shrink-0 text-amber-300 shadow-sm">
                      <MapPin className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-300" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">38 District Arenas</h3>
                      <span className="text-[11px] sm:text-xs text-gray-400 block mt-0.5">Live Cooking Workstations</span>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-400/80 bg-amber-400/10 flex items-center justify-center flex-shrink-0 text-amber-300 shadow-sm">
                      <Utensils className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-300" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">Master Chef Jury Panel</h3>
                      <span className="text-[11px] sm:text-xs text-gray-400 block mt-0.5">Taste • Authenticity • Technique</span>
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-400/80 bg-amber-400/10 flex items-center justify-center flex-shrink-0 text-amber-300 shadow-sm">
                      <Trophy className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-300" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">Chennai Grand Finale</h3>
                      <span className="text-[11px] sm:text-xs text-amber-300/90 block mt-0.5">Villa &amp; Golden Ladle (தங்கக் கரண்டி)</span>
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
                    VIEW EVENT FIXTURES
                  </Link>
                </div>
              </div>

              {/* Right Column: High-End Culinary Artifact Medallion (0% Text Overlap) */}
              <div className="hidden lg:flex flex-col items-center justify-center p-6 rounded-3xl bg-black/40 border border-amber-400/20 backdrop-blur-md shadow-2xl flex-shrink-0">
                <InteractiveCulinaryArtifact type="cooker" size="lg" />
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
        {/* SECTION 2: LUXURY WHITE SECTION – VISION & CORE PILLARS (STICKY SCROLL) */}
        {/* =================================================================== */}
        <section className="relative py-20 sm:py-24 pb-28 sm:pb-36 bg-white text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 overflow-visible">
          <div className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column: Sticky Mission Statement */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6 scroll-reveal-left z-10">
                <div className="inline-flex items-center gap-2 text-thezar-crimson-light text-xs font-bold uppercase tracking-[0.2em] font-serif bg-amber-50 px-3.5 py-1.5 rounded-full border border-thezar-gold/30 shadow-xs">
                  <Award className="w-4 h-4 text-thezar-gold" />
                  CULINARY MISSION • பாரம்பரிய சுவை
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A0508] font-heading leading-tight">
                  Bringing Tamil Nadu’s Timeless Culinary Heritage to the World Stage
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-thezar-gold via-thezar-crimson-light to-transparent rounded-full" />
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Tamil Nadu’s culinary heritage spans millennia — from the complex spice balances of Chettinad and Kongunadu festive banquets to the delicate coconut sodhi of Tirunelveli and the royal Seeraga Samba biryanis of the south.
                </p>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  <strong className="text-thezar-crimson-dark">THEZAR Culinary League</strong> unites passionate home cooks, traditional recipe custodians, and master chefs from all 38 districts onto a single verified digital stage. Every round is scored transparently on live workstations with verified master juries.
                </p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-bold text-thezar-crimson-dark hover:text-thezar-gold transition-colors group"
                  >
                    <span>Read Our Official Charter</span>
                    <ChevronRight className="w-4 h-4 text-thezar-gold group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Right Column: 4 Feature Cards with Staggered Scroll-Reveal Animations */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-thezar-gold/30 shadow-md space-y-3 hover:border-thezar-gold transition-all scroll-reveal reveal-delay-1 hover-lift">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-sm">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1A0508] font-heading text-base">Transparent Jury Scoring</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Independent evaluation across taste, aroma balance, visual plating, and traditional authenticity.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-thezar-gold/30 shadow-md space-y-3 hover:border-thezar-gold transition-all scroll-reveal reveal-delay-2 hover-lift">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1A0508] font-heading text-base">38 District Live Arenas</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Dedicated live kitchen workstations and local district secretariats across Tamil Nadu.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-thezar-gold/30 shadow-md space-y-3 hover:border-thezar-gold transition-all scroll-reveal reveal-delay-3 hover-lift">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-sm">
                    <Home className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1A0508] font-heading text-base">Luxury Villa &amp; Golden Ladle</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    A ₹1 Crore Luxury Residential Villa in Chennai and the Golden Ladle (தங்கக் கரண்டி) for the State Champion.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-thezar-gold/30 shadow-md space-y-3 hover:border-thezar-gold transition-all scroll-reveal reveal-delay-4 hover-lift">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-sm">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1A0508] font-heading text-base">Digital QR Kitchen Pass</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Instant digital QR gate pass on your phone for direct kitchen workstation access without queues.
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
        {/* SECTION 3: ROYAL VELVET CRIMSON GALA – CULINARY CATEGORIES (DARK) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 space-y-14 overflow-hidden">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-thezar-gold text-xs font-bold uppercase tracking-[0.25em] font-serif">
              CULINARY TRACKS • அறுசுவை பிரிவுகள் 2026
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white">
              Official Competition Tracks
            </h2>
            <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-thezar-gold to-transparent mx-auto mt-2" />
            <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto pt-2">
              Four prestigious culinary categories celebrating authenticity, technique, secret grandmother masalas, and grand presentation.
            </p>

            {/* Interactive Culinary Showcase Medallions */}
            <div className="flex items-center justify-center gap-8 pt-2">
              <InteractiveCulinaryArtifact type="tawa" size="sm" />
              <InteractiveCulinaryArtifact type="pot" size="sm" />
            </div>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            style={{ perspective: '1200px' }}
          >
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.slug}
                  className={`luxury-card gold-sheen-card p-7 rounded-3xl flex flex-col justify-between group relative overflow-hidden culinary-card-reveal card-tilt-${idx + 1} reveal-delay-${idx + 1} hover:-translate-y-3 hover:shadow-[0_20px_45px_rgba(212,175,55,0.3)] hover:border-amber-400 transition-all duration-500`}
                >
                  {/* Glowing Top Gold Hairline */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                  <div className="space-y-4 relative z-10">
                    <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center text-thezar-crimson-dark shadow-gold-glow group-hover:scale-115 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-thezar-gold bg-thezar-gold/15 px-3 py-1 rounded-full border border-thezar-gold/30">
                      {cat.badge}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold font-heading text-white group-hover:text-thezar-gold transition-colors">
                        {cat.title}
                      </h3>
                      <span className="text-xs text-amber-300 font-bold block mt-0.5">
                        {cat.tamilTitle}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">{cat.desc}</p>
                  </div>

                  <div className="pt-6 border-t border-gray-800/80 mt-6 flex items-center justify-between relative z-10">
                    <span className="text-[11px] text-gray-400 font-semibold">{cat.stat}</span>
                    <Link
                      href={`/competitions/${cat.slug}`}
                      className="text-xs font-bold text-thezar-gold group-hover:text-amber-200 transition-colors flex items-center gap-1 group/btn"
                    >
                      <span>Track Guidelines</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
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
        {/* SECTION 4: LUXURY WHITE SECTION – HOW THE COMPETITION WORKS (STICKY SCROLL) */}
        {/* =================================================================== */}
        <section className="py-24 bg-white text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 border-y border-gray-100 overflow-visible">
          <div className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column: Sticky Timeline Header & Progress Tracker */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6 scroll-reveal-left z-10">
                <div className="inline-flex items-center gap-2 text-thezar-crimson-light text-xs font-bold uppercase tracking-[0.25em] font-serif bg-amber-50 px-3.5 py-1.5 rounded-full border border-thezar-gold/30">
                  PATH TO THE CHAMPIONSHIP
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#1A0508] leading-tight">
                  How the Competition Works
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-thezar-gold via-thezar-crimson-light to-transparent rounded-full" />
                <p className="text-xs sm:text-base text-gray-600 leading-relaxed">
                  From local district live heats to the Chennai Grand Finale — a transparent, 5-stage culinary journey celebrating Tamil Nadu&apos;s authentic recipes.
                </p>

                {/* Vertical Stage Navigator Pills */}
                <div className="hidden sm:flex flex-col gap-2.5 pt-2">
                  {journeySteps.map((s, idx) => (
                    <div
                      key={s.num}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#FCFAF6] border border-gray-200/80 text-xs font-semibold text-gray-700"
                    >
                      <span className="w-6 h-6 rounded-full gold-gradient text-thezar-crimson-dark font-black flex items-center justify-center text-[10px] shadow-xs flex-shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-bold text-gray-900">{s.title}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href="/contestant/register"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-[#991B1B] hover:bg-[#B91C1C] text-white shadow-md transition-all group"
                  >
                    <span>Register For Season 2026</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Right Column: 5 Stage Cards that Scroll Alongside with Staggered Reveal */}
              <div className="lg:col-span-7 space-y-5">
                {journeySteps.map((step, idx) => (
                  <div
                    key={step.num}
                    className={`p-6 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#FCFAF6] border border-thezar-gold/30 shadow-md space-y-4 hover:border-thezar-gold hover:shadow-lg transition-all scroll-reveal reveal-delay-${(idx % 4) + 1} hover-lift`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl gold-gradient text-thezar-crimson-dark font-black flex items-center justify-center text-sm font-heading shadow-sm flex-shrink-0">
                          {step.num}
                        </span>
                        <div>
                          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-thezar-crimson-dark block">
                            STAGE {idx + 1} OF 5
                          </span>
                          <h3 className="font-bold text-[#1A0508] text-lg sm:text-xl font-heading leading-tight">
                            {step.title}
                          </h3>
                        </div>
                      </div>

                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                        {idx === 0 && 'Instant QR Pass'}
                        {idx === 1 && 'District Screening'}
                        {idx === 2 && 'Live Workstations'}
                        {idx === 3 && 'Zonal Showdown'}
                        {idx === 4 && '₹1 Crore Villa Final'}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-13">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 5: LUXURY WHITE SECTION – 38 DISTRICTS EXPLORER */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 bg-[#FAF7F2] text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 overflow-hidden">
          <div className="w-full space-y-12">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-gray-200 pb-6 sticky top-16 z-20 bg-[#FAF7F2]/95 backdrop-blur-md pt-2">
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
                className="px-6 py-3 rounded-xl border-2 border-thezar-crimson-dark text-thezar-crimson-dark text-xs font-bold uppercase tracking-wider hover:bg-thezar-crimson-dark hover:text-white transition-all shadow-sm flex-shrink-0"
              >
                Explore All 38 Districts →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9 gap-2 sm:gap-3">
              {TAMIL_NADU_DISTRICTS.slice(0, 18).map((d, idx) => {
                const isPilot = d.code === 'TVL';
                return (
                  <Link
                    key={d.code}
                    href={`/districts/${d.slug}`}
                    className={`p-2.5 sm:p-3.5 rounded-xl border text-left transition-all scroll-reveal reveal-delay-${(idx % 6) + 1} hover-lift ${
                      isPilot
                        ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-thezar-gold shadow-md font-bold'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-thezar-gold hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] sm:text-xs font-mono font-bold text-thezar-crimson-dark">{d.code}</span>
                      {isPilot && (
                        <span className="text-[8px] sm:text-[9px] bg-thezar-gold text-thezar-crimson-dark px-1.5 py-0.2 rounded font-black">
                          PILOT
                        </span>
                      )}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold mt-1 truncate text-[#1A0508]">{d.name}</div>
                    <div className="text-[9px] sm:text-[10px] text-gray-500">{d.zone} Zone</div>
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
        <section className="relative py-20 sm:py-24 pb-28 sm:pb-36 w-full px-3.5 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 overflow-hidden">
          <div className="p-5 sm:p-8 lg:p-14 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#200206] via-[#38040B] to-[#1A0105] text-white shadow-2xl relative overflow-hidden border-2 border-thezar-gold/40 scroll-reveal-scale">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
              {/* Left Column: All Text Information */}
              <div className="max-w-2xl space-y-6">
                <span className="inline-block px-3.5 py-1 rounded-full gold-gradient text-thezar-crimson-dark text-[11px] font-black uppercase tracking-widest shadow-gold-glow">
                  CHENNAI GRAND FINALE • ₹1 CRORE GRAND PRIZE
                </span>
                <h2 className="text-3xl sm:text-5xl font-black font-heading leading-tight">
                  Win the Championship: <span className="gold-text-gradient">Luxury Villa &amp; Golden Ladle (தங்கக் கரண்டி)</span>
                </h2>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  The crowned State Culinary Champion of THEZAR 2026 will be awarded a ₹1 Crore Luxury Residential Villa in Chennai along with the historic <strong>Golden Ladle (தங்கக் கரண்டி)</strong> Trophy of Tamil Nadu.
                </p>
                <div className="p-4 bg-black/60 rounded-xl border border-thezar-gold/20 text-xs text-gray-300 space-y-1">
                  <span className="font-bold text-thezar-gold">Official Governance:</span>
                  <p className="text-[11px] text-gray-400">
                    Prize allocation, residency title deeds, and trophy honors are subject to official THEZAR 2026 rules and verified by certified jury scorecards.
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    href="/contestant/register"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest gold-gradient text-thezar-crimson-dark shadow-gold-glow hover:brightness-110"
                  >
                    <Sparkles className="w-4 h-4 text-thezar-crimson-dark" /> REGISTER FOR SEASON 2026
                  </Link>
                </div>
              </div>

              {/* Right Column: 24K Championship Golden Ladle Trophy Showcase (0% Text Overlap) */}
              <div className="hidden lg:flex flex-col items-center justify-center p-6 rounded-3xl bg-black/40 border border-thezar-gold/20 backdrop-blur-md shadow-2xl flex-shrink-0">
                <InteractiveCulinaryArtifact type="ladle" size="lg" />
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
        {/* SECTION 7: LUXURY IVORY SECTION – FREQUENTLY ASKED QUESTIONS (STICKY SCROLL) */}
        {/* =================================================================== */}
        <section className="relative py-24 pb-28 sm:pb-36 bg-gradient-to-b from-white via-[#FCFAF7] to-[#FAF8F5] text-[#1A0508] w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 border-t border-amber-200/40 overflow-visible">
          <div className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column: Sticky FAQ Header & Quick Helpdesk */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6 scroll-reveal-left z-10">
                <div className="space-y-2.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#B45309] font-serif block">
                    FREQUENTLY ASKED QUESTIONS
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-black font-serif text-thezar-charcoal tracking-tight leading-tight">
                    Contestant <br />
                    <span className="text-[#991B1B]">Guidelines &amp; FAQ</span>
                  </h2>
                  <div className="flex items-center gap-2 pt-1">
                    <div className="h-[1.5px] w-12 bg-gradient-to-r from-transparent to-[#D97706]" />
                    <span className="text-amber-500 text-xs">◆</span>
                    <div className="h-[1.5px] w-12 bg-gradient-to-l from-transparent to-[#D97706]" />
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                  Everything you need to know about district auditions, workstation provisions, master chef evaluation criteria, and eligibility.
                </p>

                {/* Pre-Footer Helpdesk Card (Sticky on Left) */}
                <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-50/80 via-white to-amber-50/80 border border-amber-300/70 shadow-xs space-y-3">
                  <div>
                    <h4 className="font-serif font-bold text-gray-900 text-sm sm:text-base">
                      Have more questions about your district auditions?
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Our Central Secretariat team is active 24/7 to assist participants and guardians.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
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

              {/* Right Column: 4 FAQ Cards Scrolling Alongside */}
              <div className="lg:col-span-7 space-y-4">
                {/* FAQ 1 */}
                <div className="p-6 rounded-2xl border border-amber-200/80 bg-white/95 shadow-xs hover:border-[#991B1B]/40 hover:shadow-md transition-all space-y-2.5 group scroll-reveal reveal-delay-1 hover-lift">
                  <div className="flex items-center gap-3.5">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 p-0.5 shadow-2xs flex items-center justify-center flex-shrink-0">
                      <span className="w-full h-full rounded-full bg-white flex items-center justify-center text-[11px] font-serif font-black text-[#991B1B]">
                        01
                      </span>
                    </span>
                    <h3 className="font-bold text-[#991B1B] text-base font-serif group-hover:text-red-700 transition-colors">
                      Who is eligible to participate in the competition?
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-11">
                    All Tamil Nadu residents aged 14 to 75 — including passionate home cooks, traditional recipe custodians, and self-taught culinary talents — are warmly welcome. No culinary diploma is required; passion, authentic flavor, and cleanliness are what count!
                  </p>
                </div>

                {/* FAQ 2 */}
                <div className="p-6 rounded-2xl border border-amber-200/80 bg-white/95 shadow-xs hover:border-[#991B1B]/40 hover:shadow-md transition-all space-y-2.5 group scroll-reveal reveal-delay-2 hover-lift">
                  <div className="flex items-center gap-3.5">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 p-0.5 shadow-2xs flex items-center justify-center flex-shrink-0">
                      <span className="w-full h-full rounded-full bg-white flex items-center justify-center text-[11px] font-serif font-black text-[#991B1B]">
                        02
                      </span>
                    </span>
                    <h3 className="font-bold text-[#991B1B] text-base font-serif group-hover:text-red-700 transition-colors">
                      Is there any registration fee to enter?
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-11">
                    Registration for the pilot district arena in Tirunelveli and district auditions is 100% free of cost. You can easily register online with your mobile number and OTP.
                  </p>
                </div>

                {/* FAQ 3 */}
                <div className="p-6 rounded-2xl border border-amber-200/80 bg-white/95 shadow-xs hover:border-[#991B1B]/40 hover:shadow-md transition-all space-y-2.5 group scroll-reveal reveal-delay-3 hover-lift">
                  <div className="flex items-center gap-3.5">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 p-0.5 shadow-2xs flex items-center justify-center flex-shrink-0">
                      <span className="w-full h-full rounded-full bg-white flex items-center justify-center text-[11px] font-serif font-black text-[#991B1B]">
                        03
                      </span>
                    </span>
                    <h3 className="font-bold text-[#991B1B] text-base font-serif group-hover:text-red-700 transition-colors">
                      What equipment and provisions are provided at the cooking station?
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-11">
                    Each participant is assigned a dedicated live workstation with induction/gas ranges, running water, safety aprons, cutting boards, and basic prep cookware. Contestants bring their own signature spice blends and secret fresh ingredients.
                  </p>
                </div>

                {/* FAQ 4 */}
                <div className="p-6 rounded-2xl border border-amber-200/80 bg-white/95 shadow-xs hover:border-[#991B1B]/40 hover:shadow-md transition-all space-y-2.5 group scroll-reveal reveal-delay-4 hover-lift">
                  <div className="flex items-center gap-3.5">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 p-0.5 shadow-2xs flex items-center justify-center flex-shrink-0">
                      <span className="w-full h-full rounded-full bg-white flex items-center justify-center text-[11px] font-serif font-black text-[#991B1B]">
                        04
                      </span>
                    </span>
                    <h3 className="font-bold text-[#991B1B] text-base font-serif group-hover:text-red-700 transition-colors">
                      How do the Master Chef judges evaluate contestants?
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-11">
                    Scoring is standardized across 5 key criteria: Taste &amp; Aroma (30%), Traditional Authenticity &amp; Technique (20%), Visual Plating (20%), Kitchen Hygiene &amp; Cleanliness (15%), and Time Management (15%). Scorecards are locked cryptographically.
                  </p>
                </div>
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
