import React from 'react';
import Link from 'next/link';
import {
  Calendar,
  MapPin,
  Ticket,
  Award,
  Sparkles,
  Users,
  Lightbulb,
  Heart,
  ShieldCheck,
  Smartphone,
  ArrowRight,
  ChevronRight,
  CakeSlice,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SectionHeading } from '@/components/SectionHeading';
import { CountdownTimer } from '@/components/CountdownTimer';
import { FAQAccordion } from '@/components/FAQAccordion';
import { StickyMobileRegistrationBar } from '@/components/StickyMobileRegistrationBar';
import { OFFICIAL_FAQS } from '@/lib/faq-data';
import { getStore } from '@/lib/server/store';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const store = getStore();
  const featuredEvent = store.events.find((e) => e.isFeatured) || store.events[0];
  const categories = store.categories
    .filter((c) => c.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const gallery = store.gallery
    .filter((g) => g.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, 4);

  const feeRupees = Math.round((featuredEvent?.registrationFeePaise || 10000) / 100);
  const isRegOpen = featuredEvent?.status === 'REGISTRATION_OPEN';

  const whyParticipate = [
    {
      icon: Sparkles,
      title: 'Showcase Your Talent',
      desc: 'Express your creativity and present your unique baking skills.',
    },
    {
      icon: Users,
      title: 'Connect with the Community',
      desc: 'Meet individuals who share your enthusiasm for cakes and baking.',
    },
    {
      icon: Lightbulb,
      title: 'Discover New Inspiration',
      desc: 'Explore different techniques, flavours and creative ideas.',
    },
    {
      icon: Heart,
      title: 'Celebrate Your Creativity',
      desc: 'Take pride in your passion and artistic expression.',
    },
    {
      icon: ShieldCheck,
      title: 'Affordable Registration',
      desc: `Begin your Cake Thiruvila journey with a registration fee of just ₹${feeRupees}.`,
    },
    {
      icon: Smartphone,
      title: 'Seamless Digital Experience',
      desc: 'Register online, manage your participation and access your event details.',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Create Your Account',
      desc: 'Sign up and securely verify your account.',
    },
    {
      num: '02',
      title: 'Complete Registration',
      desc: 'Provide your participant information and select an applicable category.',
    },
    {
      num: '03',
      title: `Pay ₹${feeRupees}`,
      desc: 'Complete your registration fee through secure online checkout.',
    },
    {
      num: '04',
      title: 'Receive Your Digital Pass',
      desc: 'Access your confirmed registration and digital event pass from your dashboard.',
    },
  ];

  const marqueeItems = [
    'CAKE THIRUVILA • KOVILPATTI',
    'கேக் திருவிழா • கோவில்பட்டி',
    'WHERE EVERY SLICE TELLS A STORY',
    'CREATE. CELEBRATE. INSPIRE.',
    `REGISTRATION FEE ₹${feeRupees}`,
  ];

  return (
    <>
      <Navbar announcementText={featuredEvent?.announcementBarText} />

      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929] pb-20 lg:pb-0">
        {/* SECTION 1: PREMIUM EDITORIAL HERO SECTION */}
        <section className="relative bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 overflow-hidden">
          {/* Atmospheric Background Photography with Deep Burgundy (#65000B) Overlay */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <img
              src="/images/cake-thiruvila/cake-showcase.jpg"
              alt=""
              className="w-full h-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-[#65000B]/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#65000B] via-[#65000B]/85 to-[#65000B]/70" />
          </div>

          {/* Subtle Ambient Radial Gold & Burgundy Aura */}
          <div
            aria-hidden="true"
            className="ambient-gold-glow absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#D4A33D]/15 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 w-[360px] h-[360px] rounded-full bg-[#B50918]/25 blur-3xl pointer-events-none"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Editorial Content */}
              <div className="lg:col-span-6 space-y-6">
                <div className="hero-animate stagger-1 inline-flex items-center gap-3">
                  <span className="h-px w-8 bg-[#D4A33D]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4A33D]">
                    THEZAR PROUDLY PRESENTS • KOVILPATTI
                  </p>
                </div>

                <div className="hero-animate stagger-2 space-y-2">
                  <h1
                    className="font-serif font-extrabold tracking-tight text-[#F8F5EF] leading-[1.02]"
                    style={{ fontSize: 'clamp(2.6rem, 5.2vw, 4.9rem)' }}
                  >
                    CAKE THIRUVILA
                  </h1>
                  <p className="font-tamil text-xl sm:text-2xl lg:text-3xl font-semibold text-[#D4A33D]">
                    கேக் திருவிழா
                  </p>
                </div>

                <p className="hero-animate stagger-3 font-heading italic text-lg sm:text-xl text-[#F8F5EF]/95 border-l-2 border-[#D4A33D] pl-4">
                  Where Every Slice Tells a Story.
                </p>

                <p className="hero-animate stagger-4 text-base sm:text-lg text-[#F8F5EF]/85 leading-relaxed max-w-xl">
                  Every cake begins in someone&apos;s kitchen with patience, warmth, and a story
                  worth sharing. Join fellow home bakers, pastry artists, and cake lovers in
                  Kovilpatti for a heartfelt celebration of flavour and craftsmanship.
                </p>

                <div className="hero-animate stagger-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                  <Link
                    href="/contestant/register"
                    className="btn-royal-shimmer inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm sm:text-base font-semibold border border-[#D4A33D]/50 min-h-[48px] shadow-sm"
                  >
                    <span>Register Now • ₹{feeRupees}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/events/cake-thiruvila"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-transparent hover:bg-[#7D0C18] text-[#F8F5EF] text-sm sm:text-base font-semibold border border-[#D4A33D]/60 transition-all duration-300 hover:-translate-y-0.5 min-h-[48px]"
                  >
                    <span>Explore the Event</span>
                  </Link>
                </div>

                {/* Humanised Community & Event Highlights Strip */}
                <div className="hero-animate stagger-6 pt-3 border-t border-[#D4A33D]/25 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F8F5EF]/80">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4A33D]" />
                    Home Bakers &amp; Cake Artists
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4A33D]" />
                    Instant Digital QR Pass
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4A33D]" />
                    Create. Celebrate. Inspire.
                  </span>
                </div>
              </div>

              {/* Right Layered Editorial Collage (Celebration Cake + Human Baker Craft) */}
              <div className="lg:col-span-6 hero-image-animate">
                <div className="relative mx-auto max-w-lg lg:max-w-none lg:pl-6 pb-8 sm:pb-10">
                  {/* Subtle Offset Gold Frame Behind Main Arch */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute top-4 right-0 left-10 bottom-6 rounded-t-[160px] rounded-b-xl border border-[#D4A33D]/40 pointer-events-none"
                  />

                  {/* Main Editorial Arch Frame */}
                  <div className="relative rounded-t-[120px] sm:rounded-t-[160px] rounded-b-xl overflow-hidden border-2 border-[#D4A33D]/70 bg-[#470007] shadow-editorial-lg">
                    <img
                      src="/images/cake-thiruvila/hero-cake.jpg"
                      alt="Three-tiered luxury celebration cake with ivory buttercream, edible gold leaf, and burgundy florals"
                      width={900}
                      height={700}
                      className="hero-ken-burns w-full h-[340px] sm:h-[440px] lg:h-[500px] object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#470007]/60 via-transparent to-transparent pointer-events-none"
                    />
                  </div>

                  {/* Overlapping Human Craftsmanship Inset Card */}
                  <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-2 left-0 bg-[#F8F5EF] text-[#292929] p-3 pr-5 rounded-xl border-2 border-[#D4A33D] shadow-editorial-lg max-w-xs">
                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-[#D4A33D]/50">
                      <img
                        src="/images/cake-thiruvila/artisan-decorating.jpg"
                        alt="Artisan baker hand-piping buttercream and placing gold leaf"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E741E]">
                        Crafted by Hand
                      </p>
                      <p className="font-heading text-sm font-bold text-[#65000B] leading-snug">
                        Real Bakers. Real Stories.
                      </p>
                      <p className="text-[11px] text-[#57534E]">Kovilpatti • Entry ₹{feeRupees}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDITORIAL GOLD MARQUEE RIBBON */}
        <div className="bg-[#470007] text-[#D4A33D] border-b border-[#D4A33D]/35 py-3 overflow-hidden select-none">
          <div className="marquee-track items-center gap-8 text-xs font-semibold uppercase tracking-[0.24em]">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 shrink-0">
                <span>{item}</span>
                <span className="text-[#F8F5EF]/40">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* SECTION 2: EVENT INFORMATION STRIP */}
        <section className="bg-white border-b border-[#D4A33D]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="scroll-reveal stagger-1 luxury-card flex items-start gap-3.5 p-4 rounded-lg border border-[#D4A33D]/25 bg-[#F8F5EF]/60">
                <CakeSlice className="w-5 h-5 text-[#65000B] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                    Event Name
                  </span>
                  <span className="font-serif text-base font-bold text-[#292929]">
                    {featuredEvent?.name || 'Cake Thiruvila'}
                  </span>
                </div>
              </div>

              <div className="scroll-reveal stagger-2 luxury-card flex items-start gap-3.5 p-4 rounded-lg border border-[#D4A33D]/25 bg-[#F8F5EF]/60">
                <Calendar className="w-5 h-5 text-[#65000B] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                    Event Date
                  </span>
                  <span className="font-serif text-base font-bold text-[#292929]">
                    {featuredEvent?.eventDate || 'To Be Announced'}
                  </span>
                </div>
              </div>

              <div className="scroll-reveal stagger-3 luxury-card flex items-start gap-3.5 p-4 rounded-lg border border-[#D4A33D]/25 bg-[#F8F5EF]/60">
                <MapPin className="w-5 h-5 text-[#65000B] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                    Venue
                  </span>
                  <span className="font-serif text-base font-bold text-[#292929]">
                    {featuredEvent?.venueName || 'Kovilpatti, Tamil Nadu'}
                  </span>
                </div>
              </div>

              <div className="scroll-reveal stagger-4 luxury-card flex items-start gap-3.5 p-4 rounded-lg border border-[#D4A33D]/40 bg-[#65000B]/5">
                <Ticket className="w-5 h-5 text-[#B50918] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#57534E]">
                    Registration Fee
                  </span>
                  <span className="font-serif text-base font-bold text-[#65000B]">
                    ₹{feeRupees}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: ABOUT THE EVENT */}
        <section className="py-16 sm:py-20 lg:py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 scroll-reveal-left">
                <div className="group rounded-xl overflow-hidden border border-[#D4A33D]/50 shadow-editorial">
                  <img
                    src="/images/cake-thiruvila/artisan-decorating.jpg"
                    alt="Artisan baker piping buttercream and placing edible gold leaf on a celebration cake"
                    loading="lazy"
                    className="w-full h-[300px] sm:h-[420px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 space-y-5 scroll-reveal-right">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E741E]">
                  MORE THAN JUST A CAKE
                </p>
                <h2
                  className="font-serif font-bold text-[#65000B] leading-tight"
                  style={{ fontSize: 'clamp(1.9rem, 3.2vw, 3rem)' }}
                >
                  A Festival of Flavours, Passion &amp; Creativity
                </h2>
                <p className="text-base sm:text-lg text-[#292929]/90 leading-relaxed">
                  Cake Thiruvila is a celebration of the imagination, craftsmanship and dedication
                  behind every delicious creation.
                </p>
                <p className="text-base text-[#57534E] leading-relaxed">
                  From beautifully crafted designs to unforgettable flavours, this festival brings
                  the joy of baking to a shared stage. It is a platform for creative individuals to
                  express their passion, explore new possibilities and connect with a community
                  that shares their love for cakes.
                </p>
                <p className="font-tamil text-base sm:text-lg font-semibold text-[#65000B] border-l-2 border-[#D4A33D] pl-4">
                  சுவையும் கலையும் சங்கமிக்கும் இனிய திருவிழா!
                </p>
                <div className="pt-2">
                  <Link
                    href="/events/cake-thiruvila"
                    className="btn-royal-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#65000B] hover:bg-[#470007] text-[#F8F5EF] text-sm font-semibold border border-[#D4A33D]/40 min-h-[44px]"
                  >
                    <span>Discover Cake Thiruvila</span>
                    <ArrowRight className="w-4 h-4 text-[#D4A33D]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: EVENT HIGHLIGHTS */}
        <section className="py-16 sm:py-20 bg-white border-y border-[#D4A33D]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow="EVENT HIGHLIGHTS"
                title="Discover the Sweetest Celebration"
                description="An experience filled with creativity, inspiration and a shared love for baking."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(featuredEvent?.highlights || []).map((item, idx) => (
                <div
                  key={idx}
                  className={`scroll-reveal stagger-${idx + 1} luxury-card p-6 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/35 space-y-3`}
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#65000B] text-[#D4A33D] font-serif text-sm font-bold">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#65000B]">{item.title}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="scroll-reveal flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-xl bg-[#F8F5EF] border border-[#D4A33D]/50">
              <div className="space-y-1 text-center sm:text-left">
                <p className="font-heading text-lg font-bold text-[#65000B]">
                  Every creation deserves to be seen.
                </p>
                <p className="text-sm text-[#57534E]">
                  Reserve your participant pass for Cake Thiruvila today, registration fee is ₹{feeRupees}.
                </p>
              </div>
              <Link
                href="/contestant/register"
                className="btn-royal-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold border border-[#D4A33D]/40 shrink-0 min-h-[44px]"
              >
                <span>Claim Your Spot • ₹{feeRupees}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 5: COMPETITION CATEGORIES PREVIEW */}
        <section className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow="COMPETITION CATEGORIES"
                title="Find Your Signature Category"
                description="Every baker has a unique style. Discover the category that best represents your creativity and passion."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {categories.map((cat, idx) => (
                <article
                  key={cat.id}
                  className={`scroll-reveal-scale stagger-${(idx % 4) + 1} luxury-card group bg-white rounded-lg border border-[#D4A33D]/35 overflow-hidden shadow-editorial flex flex-col`}
                >
                  <div className="h-56 sm:h-64 overflow-hidden bg-[#F2ECE1]">
                    <img
                      src={cat.imageUrl || '/images/cake-thiruvila/cake-showcase.jpg'}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-2xl font-bold text-[#65000B]">
                          {cat.name}
                        </h3>
                        {cat.isDraft && (
                          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-[#F8F5EF] border border-[#D4A33D]/40 text-[#9E741E]">
                            Draft
                          </span>
                        )}
                      </div>
                      {cat.tamilName && (
                        <p className="font-tamil text-sm font-medium text-[#9E741E]">
                          {cat.tamilName}
                        </p>
                      )}
                      <p className="text-sm sm:text-base text-[#292929]/85 leading-relaxed">
                        {cat.description}
                      </p>
                      {cat.eligibility && (
                        <p className="text-xs text-[#57534E] pt-1">
                          <strong className="text-[#292929]">Eligibility:</strong> {cat.eligibility}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#D4A33D]/20">
                      <Link
                        href={`/categories/${cat.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#65000B]/30 text-sm font-semibold text-[#65000B] hover:bg-[#65000B]/5 transition-colors min-h-[44px]"
                      >
                        <span>View Details</span>
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                      {isRegOpen && cat.registrationOpen && (
                        <Link
                          href={`/contestant/register?category=${cat.slug}`}
                          className="btn-royal-shimmer inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold min-h-[44px]"
                        >
                          <span>Register Now</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center scroll-reveal">
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#65000B] text-[#65000B] hover:bg-[#65000B] hover:text-[#F8F5EF] text-sm font-semibold transition-all duration-300 min-h-[44px]"
              >
                <span>Explore All Categories</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 6: WHY PARTICIPATE? */}
        <section className="py-16 sm:py-20 bg-[#65000B] text-[#F8F5EF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow="WHY PARTICIPATE"
                title="Your Passion Deserves a Stage"
                description="Turn your love for baking into a memorable experience."
                light
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyParticipate.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`scroll-reveal stagger-${(idx % 6) + 1} p-6 rounded-lg bg-[#470007]/80 border border-[#D4A33D]/35 hover:border-[#D4A33D] transition-all duration-300 hover:-translate-y-1 space-y-3`}
                  >
                    <Icon className="w-6 h-6 text-[#D4A33D]" />
                    <h3 className="font-serif text-xl font-bold text-[#F8F5EF]">{item.title}</h3>
                    <p className="text-sm text-[#F8F5EF]/80 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="scroll-reveal text-center pt-2">
              <Link
                href="/contestant/register"
                className="btn-royal-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm sm:text-base font-semibold border border-[#D4A33D]/50 min-h-[48px]"
              >
                <span>Step Onto the Stage: Register for ₹{feeRupees}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 7: HOW TO PARTICIPATE */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#D4A33D]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow="REGISTRATION PROCESS"
                title="Your Sweet Journey Begins Here"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, idx) => (
                <div
                  key={step.num}
                  className={`scroll-reveal stagger-${idx + 1} luxury-card p-6 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/40 space-y-3`}
                >
                  <span className="font-serif text-3xl font-bold text-[#D4A33D] block">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#65000B]">{step.title}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center scroll-reveal">
              <Link
                href="/contestant/register"
                className="btn-royal-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm sm:text-base font-semibold border border-[#D4A33D]/40 min-h-[48px]"
              >
                <span>Start My Registration</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 8: EVENT COUNTDOWN */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center scroll-reveal-scale">
            <SectionHeading
              eyebrow="COUNTDOWN"
              title="The Sweetest Celebration Is Getting Closer"
              description="Get ready to experience a festival where creativity meets flavour."
            />
            <CountdownTimer
              eventDate={featuredEvent?.eventDate}
              eventStartTime={featuredEvent?.eventStartTime}
              status={featuredEvent?.status}
            />
          </div>
        </section>

        {/* SECTION 9: GALLERY PREVIEW */}
        <section className="py-16 sm:py-20 bg-white border-y border-[#D4A33D]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow="GALLERY"
                title="A World of Sweet Inspiration"
                description="Explore the beauty, detail and creativity that make cake artistry truly extraordinary."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {gallery.map((img, idx) => (
                <Link
                  key={img.id}
                  href="/gallery"
                  className={`scroll-reveal-scale stagger-${idx + 1} luxury-card group relative rounded-lg overflow-hidden border border-[#D4A33D]/35 bg-[#F8F5EF]`}
                >
                  <div className="h-64 overflow-hidden">
                    <img
                      src={img.imageUrl}
                      alt={img.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5 bg-white border-t border-[#D4A33D]/20">
                    <p className="font-serif text-sm font-bold text-[#65000B] truncate">
                      {img.title}
                    </p>
                    <p className="text-[11px] text-[#57534E]">
                      {img.isPromotional ? 'Promotional Showcase' : img.category}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center scroll-reveal">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#65000B] text-[#65000B] hover:bg-[#65000B] hover:text-[#F8F5EF] text-sm font-semibold transition-all duration-300 min-h-[44px]"
              >
                <span>Explore Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 10: FREQUENTLY ASKED QUESTIONS */}
        <section className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 scroll-reveal">
            <SectionHeading
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              title="Everything You Need to Know"
            />
            <FAQAccordion items={OFFICIAL_FAQS.slice(0, 6)} />
            <div className="text-center">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#65000B] text-[#65000B] hover:bg-[#65000B] hover:text-[#F8F5EF] text-sm font-semibold transition-all duration-300 min-h-[44px]"
              >
                <span>View All FAQs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 11: FINAL REGISTRATION BANNER */}
        <section className="relative bg-[#65000B] text-[#F8F5EF] border-t-2 border-[#D4A33D]/60 py-16 sm:py-20 overflow-hidden">
          <div
            aria-hidden="true"
            className="ambient-gold-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[260px] rounded-full bg-[#D4A33D]/15 blur-3xl pointer-events-none"
          />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 scroll-reveal-scale">
            <Award className="w-10 h-10 text-[#D4A33D] mx-auto" />
            <h2
              className="font-serif font-bold text-[#F8F5EF] leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
            >
              Life Is Sweeter When We Create Together.
            </h2>
            <p className="text-base sm:text-lg text-[#F8F5EF]/85 max-w-2xl mx-auto">
              Bring your passion, creativity and love for baking to Cake Thiruvila.
            </p>
            <p className="text-xs uppercase tracking-[0.26em] text-[#D4A33D]">
              Your Cake. Your Creativity. Your Stage.
            </p>
            <div className="pt-2 space-y-4">
              <p className="text-sm text-[#F8F5EF]/90">
                Registration Fee: <strong className="text-[#D4A33D] text-lg">₹{feeRupees}</strong>
              </p>
              <Link
                href="/contestant/register"
                className="btn-royal-shimmer inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-base font-semibold border border-[#D4A33D]/50 min-h-[48px]"
              >
                <span>Register for Cake Thiruvila</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <StickyMobileRegistrationBar registrationOpen={isRegOpen} />
      <Footer />
    </>
  );
}
