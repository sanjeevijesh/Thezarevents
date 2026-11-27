import React from 'react';
import Link from 'next/link';
import { Clock, MapPin, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { getStore } from '@/lib/server/store';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Event Schedule | Cake Thiruvila – THEZAR Events',
  description:
    'Plan your Cake Thiruvila experience and stay informed about important event activities.',
};

export default function SchedulePage() {
  const store = getStore();
  const event = store.events.find((e) => e.isFeatured) || store.events[0];
  const schedules = store.schedules
    .filter((s) => s.eventId === event.id)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
              EVENT SCHEDULE
            </p>
            <h1
              className="font-serif font-bold leading-tight"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
            >
              A Day Filled with Sweet Moments
            </h1>
            <p className="text-base sm:text-lg text-[#F8F5EF]/85 max-w-2xl mx-auto">
              Plan your Cake Thiruvila experience and stay informed about important event
              activities.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <Breadcrumbs
            items={[
              { label: 'Events', href: '/events' },
              { label: 'Event Schedule' },
            ]}
          />

          <div className="p-4 rounded-lg bg-white border border-[#D4A33D]/45 text-xs sm:text-sm text-[#57534E]">
            <strong className="text-[#65000B]">Schedule Notice:</strong> The activities below
            outline the proposed event flow. Confirmed dates and exact timings will be published
            here once finalized.
          </div>

          <div className="relative space-y-5 pl-6 border-l-2 border-[#D4A33D]/60">
            {schedules.map((item, idx) => (
              <div
                key={item.id}
                className="relative bg-white rounded-xl p-6 border border-[#D4A33D]/35 shadow-editorial"
              >
                <span className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-[#65000B] border-2 border-[#D4A33D]" />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#9E741E]">
                    Activity 0{idx + 1} • {item.status}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#65000B] bg-[#F8F5EF] px-3 py-1 rounded border border-[#D4A33D]/35">
                    <Clock className="w-3.5 h-3.5 text-[#D4A33D]" />
                    <span>
                      {item.startTime || 'To Be Announced'}
                      {item.endTime ? ` – ${item.endTime}` : ''}
                    </span>
                  </span>
                </div>
                <h2 className="font-serif text-xl font-bold text-[#65000B]">
                  {item.activityName}
                </h2>
                {item.description && (
                  <p className="text-sm text-[#57534E] mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                )}
                {item.location && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#292929] mt-3">
                    <MapPin className="w-3.5 h-3.5 text-[#B50918]" />
                    <span>{item.location}</span>
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/contestant/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold transition-colors min-h-[44px]"
            >
              <span>Register for Cake Thiruvila • ₹100</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
