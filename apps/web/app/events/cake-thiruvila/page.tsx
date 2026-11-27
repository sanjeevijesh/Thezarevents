import React from 'react';
import Link from 'next/link';
import {
  Calendar,
  MapPin,
  Ticket,
  CheckCircle2,
  ArrowRight,
  Clock,
  BookOpen,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { StickyMobileRegistrationBar } from '@/components/StickyMobileRegistrationBar';
import { OFFICIAL_FAQS } from '@/lib/faq-data';
import { getStore } from '@/lib/server/store';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Cake Thiruvila (கேக் திருவிழா) | THEZAR Events',
  description:
    'Cake Thiruvila by THEZAR: A celebration of sweetness, skill & imagination. Explore categories, schedule, guidelines and register online for ₹100.',
};

export default function CakeThiruvilaPage() {
  const store = getStore();
  const event = store.events.find((e) => e.slug === 'cake-thiruvila') || store.events[0];
  const categories = store.categories
    .filter((c) => c.eventId === event.id && c.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const schedules = store.schedules
    .filter((s) => s.eventId === event.id)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const feeRupees = Math.round(event.registrationFeePaise / 100);
  const isRegOpen = event.status === 'REGISTRATION_OPEN';

  return (
    <>
      <Navbar announcementText={event.announcementBarText} />

      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929] pb-24 lg:pb-12">
        {/* Hero */}
        <section className="relative bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-14 sm:py-20 overflow-hidden">
          <div
            aria-hidden="true"
            className="ambient-gold-glow absolute -top-20 right-0 w-[360px] h-[360px] rounded-full bg-[#D4A33D]/15 blur-3xl pointer-events-none"
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="hero-animate stagger-1 text-xs font-semibold uppercase tracking-[0.26em] text-[#D4A33D]">
                THEZAR FEATURED EVENT • KOVILPATTI
              </p>
              <div className="hero-animate stagger-2">
                <h1
                  className="font-serif font-bold leading-tight"
                  style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.25rem)' }}
                >
                  Cake Thiruvila
                </h1>
                <p className="font-tamil text-xl sm:text-2xl text-[#D4A33D] font-semibold mt-1">
                  கேக் திருவிழா
                </p>
              </div>
              <p className="hero-animate stagger-3 font-serif italic text-lg sm:text-xl text-[#F8F5EF]/95 border-l-2 border-[#D4A33D] pl-4">
                A Celebration of Sweetness, Skill &amp; Imagination
              </p>
              <p className="hero-animate stagger-4 text-base sm:text-lg text-[#F8F5EF]/85 leading-relaxed max-w-2xl">
                Every cake begins with an idea, takes shape through creativity and becomes a
                celebration through passion. Cake Thiruvila is dedicated to individuals who find joy
                in baking and beauty in creating. It is an opportunity to showcase your unique
                skills, discover inspiring creations and connect with a community of cake
                enthusiasts.
              </p>
            </div>
            <div className="lg:col-span-5 hero-image-animate">
              <div className="rounded-xl overflow-hidden border-2 border-[#D4A33D]/60 shadow-editorial-lg">
                <img
                  src="/images/cake-thiruvila/hero-cake.jpg"
                  alt="Cake Thiruvila Featured Celebration Cake"
                  className="hero-ken-burns w-full h-72 sm:h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
          <Breadcrumbs items={[{ label: 'Events', href: '/events' }, { label: 'Cake Thiruvila' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Editorial Content (8 Cols) */}
            <div className="lg:col-span-8 space-y-12">
              {/* Overview & Objectives */}
              <section className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/35 space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
                  Event Overview &amp; Objectives
                </h2>
                <p className="text-base text-[#57534E] leading-relaxed">
                  {event.description}
                </p>
                <ul className="space-y-2.5 pt-2 text-sm sm:text-base text-[#292929]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#65000B] shrink-0 mt-0.5" />
                    <span>Provide an inspiring, respectful stage for bakers and cake artists.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#65000B] shrink-0 mt-0.5" />
                    <span>Celebrate culinary artistry, flavour craftsmanship and edible design.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#65000B] shrink-0 mt-0.5" />
                    <span>Connect cake enthusiasts, home bakers and creators in one community festival.</span>
                  </li>
                </ul>
              </section>

              {/* Event Highlights */}
              <section className="space-y-5">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
                  Event Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {event.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="bg-white p-5 rounded-lg border border-[#D4A33D]/35 space-y-1.5"
                    >
                      <h3 className="font-serif text-lg font-bold text-[#65000B]">{h.title}</h3>
                      <p className="text-sm text-[#57534E]">{h.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Eligibility & Participation Requirements */}
              <section className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/35 space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
                  Eligibility &amp; Participation Requirements
                </h2>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {event.eligibilitySummary}
                </p>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {event.rulesSummary}
                </p>
                <Link
                  href="/rules"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#B50918] hover:underline"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read Official Rules &amp; Guidelines</span>
                </Link>
              </section>

              {/* Categories */}
              <section className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
                    Competition Categories
                  </h2>
                  <Link href="/categories" className="text-sm font-semibold text-[#B50918] hover:underline">
                    View All
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/categories/${cat.slug}`}
                      className="bg-white p-5 rounded-lg border border-[#D4A33D]/35 hover:border-[#65000B] transition-colors space-y-2"
                    >
                      <h3 className="font-serif text-lg font-bold text-[#65000B]">{cat.name}</h3>
                      <p className="text-sm text-[#57534E] line-clamp-2">{cat.description}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B50918]">
                        View Category Details <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>

              {/* Schedule */}
              <section className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/35 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
                    Event Schedule
                  </h2>
                  <Link href="/schedule" className="text-sm font-semibold text-[#B50918] hover:underline">
                    Full Schedule
                  </Link>
                </div>
                <div className="space-y-3">
                  {schedules.map((s) => (
                    <div
                      key={s.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/25"
                    >
                      <div>
                        <p className="font-serif font-bold text-[#65000B]">{s.activityName}</p>
                        <p className="text-xs text-[#57534E]">{s.description}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9E741E] shrink-0">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{s.startTime || 'To Be Announced'}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* FAQs */}
              <section className="space-y-5">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
                  Frequently Asked Questions
                </h2>
                <FAQAccordion items={OFFICIAL_FAQS.slice(0, 5)} />
              </section>
            </div>

            {/* Right Sticky Registration Card on Desktop (4 Cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-5">
              <div className="bg-white rounded-xl border-2 border-[#D4A33D] p-6 shadow-editorial-lg space-y-5">
                <div className="border-b border-[#D4A33D]/25 pb-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E741E]">
                    OFFICIAL REGISTRATION
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-[#65000B] mt-1">
                    {event.name}
                  </h3>
                  <p className="font-tamil text-sm text-[#9E741E]">{event.tamilName}</p>
                </div>

                <div className="space-y-3.5 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-[#65000B] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs text-[#57534E]">Event Date</span>
                      <span className="font-semibold text-[#292929]">
                        {event.eventDate || 'To Be Announced'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#65000B] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs text-[#57534E]">Venue</span>
                      <span className="font-semibold text-[#292929]">
                        {event.venueName || 'Kovilpatti, Tamil Nadu'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Ticket className="w-4 h-4 text-[#B50918] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs text-[#57534E]">Registration Fee</span>
                      <span className="font-serif text-xl font-bold text-[#65000B]">
                        ₹{feeRupees}.00
                      </span>
                    </div>
                  </div>
                </div>

                {isRegOpen ? (
                  <Link
                    href="/contestant/register"
                    className="btn-royal-shimmer w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold border border-[#D4A33D]/40 min-h-[48px]"
                  >
                    <span>Register Now • ₹{feeRupees}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <div className="p-3 rounded-md bg-[#F8F5EF] border border-[#D4A33D]/40 text-xs text-[#57534E] text-center">
                    Registrations are currently closed.
                  </div>
                )}

                <p className="text-[11px] text-[#57534E] text-center leading-relaxed">
                  Digital QR Event Pass is issued in your Participant Dashboard upon registration &amp;
                  payment confirmation.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <StickyMobileRegistrationBar registrationOpen={isRegOpen} />
      <Footer />
    </>
  );
}
