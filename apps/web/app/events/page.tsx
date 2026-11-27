'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, MapPin, Ticket, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import type { EventStatus, ThezarEvent } from '@/lib/types';

const STATUS_LABELS: Record<EventStatus, string> = {
  UPCOMING: 'Upcoming',
  REGISTRATION_OPEN: 'Registration Open',
  REGISTRATION_CLOSED: 'Registration Closed',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

export default function EventsPage() {
  const [events, setEvents] = useState<ThezarEvent[]>([]);
  const [filter, setFilter] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/events')
      .then((r) => r.json())
      .then((d) => {
        if (d?.events) setEvents(d.events);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    filter === 'ALL' ? events : events.filter((e) => e.status === filter);

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        {/* Hero */}
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
              THEZAR EVENTS
            </p>
            <h1
              className="font-serif font-bold leading-tight"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
            >
              Experiences That Bring People Together
            </h1>
            <p className="text-base sm:text-lg text-[#F8F5EF]/85 max-w-2xl mx-auto">
              Discover events by THEZAR that celebrate creativity, culture, passion and
              extraordinary talent.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <Breadcrumbs items={[{ label: 'Events' }]} />

          {/* Status Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: 'ALL', label: 'All Events' },
              { key: 'UPCOMING', label: 'Upcoming' },
              { key: 'REGISTRATION_OPEN', label: 'Registration Open' },
              { key: 'REGISTRATION_CLOSED', label: 'Registration Closed' },
              { key: 'COMPLETED', label: 'Completed' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-colors min-h-[40px] cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#65000B] text-[#F8F5EF] border-[#65000B]'
                    : 'bg-white text-[#292929] border-[#D4A33D]/40 hover:border-[#65000B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Events List */}
          {loading ? (
            <div className="grid grid-cols-1 gap-6">
              <div className="h-72 rounded-xl bg-white/70 border border-[#D4A33D]/30 animate-pulse" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-xl p-10 text-center border border-[#D4A33D]/35">
              <p className="font-serif text-xl font-bold text-[#65000B]">
                No events match this status filter.
              </p>
              <button
                type="button"
                onClick={() => setFilter('ALL')}
                className="mt-4 px-5 py-2.5 rounded-md bg-[#65000B] text-[#F8F5EF] text-sm font-semibold cursor-pointer"
              >
                Show All Events
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {filtered.map((evt) => {
                const feeRupees = Math.round(evt.registrationFeePaise / 100);
                const eventHref =
                  evt.slug === 'cake-thiruvila' ? '/events/cake-thiruvila' : '/events';
                return (
                  <article
                    key={evt.id}
                    className={`bg-white rounded-xl overflow-hidden border shadow-editorial grid grid-cols-1 lg:grid-cols-12 ${
                      evt.isFeatured ? 'border-2 border-[#D4A33D]' : 'border-[#D4A33D]/35'
                    }`}
                  >
                    <div className="lg:col-span-5 h-64 lg:h-auto bg-[#470007]">
                      <img
                        src={evt.coverImageUrl || '/images/cake-thiruvila/hero-cake.jpg'}
                        alt={evt.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {evt.isFeatured && (
                            <span className="px-3 py-1 rounded bg-[#65000B] text-[#D4A33D] text-[11px] font-semibold uppercase tracking-wider">
                              Featured Event
                            </span>
                          )}
                          <span className="px-3 py-1 rounded bg-[#F8F5EF] border border-[#D4A33D]/40 text-[#65000B] text-[11px] font-semibold">
                            {STATUS_LABELS[evt.status] || evt.status}
                          </span>
                        </div>

                        <div>
                          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
                            {evt.name}
                          </h2>
                          {evt.tamilName && (
                            <p className="font-tamil text-base font-semibold text-[#9E741E]">
                              {evt.tamilName}
                            </p>
                          )}
                        </div>

                        <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                          {evt.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs sm:text-sm">
                          <div className="flex items-center gap-2 text-[#292929]">
                            <Calendar className="w-4 h-4 text-[#D4A33D] shrink-0" />
                            <span>{evt.eventDate || 'To Be Announced'}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[#292929]">
                            <MapPin className="w-4 h-4 text-[#D4A33D] shrink-0" />
                            <span>{evt.venueName || 'To Be Announced'}</span>
                          </div>
                          <div className="flex items-center gap-2 font-semibold text-[#65000B]">
                            <Ticket className="w-4 h-4 text-[#B50918] shrink-0" />
                            <span>
                              {evt.registrationFeePaise > 0 ? `Fee: ₹${feeRupees}` : 'Archive'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {evt.slug === 'cake-thiruvila' && (
                        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#D4A33D]/20">
                          <Link
                            href={eventHref}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#65000B] text-[#65000B] hover:bg-[#65000B] hover:text-[#F8F5EF] text-sm font-semibold transition-colors min-h-[44px]"
                          >
                            <span>View Event</span>
                          </Link>
                          {evt.status === 'REGISTRATION_OPEN' && (
                            <Link
                              href="/contestant/register"
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold transition-colors min-h-[44px]"
                            >
                              <span>Register Now • ₹{feeRupees}</span>
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Future Events Section */}
          <div className="bg-white rounded-xl p-8 border border-[#D4A33D]/35 text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E741E]">
              FUTURE EVENTS
            </p>
            <p className="font-serif text-xl sm:text-2xl font-bold text-[#65000B]">
              More exciting experiences are in the making.
            </p>
            <p className="text-sm sm:text-base text-[#57534E] max-w-xl mx-auto">
              Stay connected with THEZAR for our upcoming event announcements.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
