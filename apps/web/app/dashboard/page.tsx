'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Bell, Calendar, MapPin, Ticket, CreditCard } from 'lucide-react';
import { ParticipantShell } from '@/components/ParticipantShell';
import type { Announcement, EventRegistration, ThezarEvent } from '@/lib/types';

export default function ParticipantDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [registration, setRegistration] = useState<EventRegistration | null>(null);
  const [event, setEvent] = useState<ThezarEvent | null>(null);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    Promise.all([
      fetch('/api/auth/session').then((r) => r.json()),
      fetch('/api/registrations').then((r) => (r.ok ? r.json() : null)),
      fetch('/api/events').then((r) => r.json()),
    ])
      .then(([sess, regData, evtData]) => {
        if (!sess?.authenticated) {
          router.push('/login?next=/dashboard');
          return;
        }
        setUser(sess.user);
        setRegistration(regData?.registrations?.[0] || null);
        setEvent(evtData?.featuredEvent || null);
        setAnnouncements(evtData?.announcements || []);
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <ParticipantShell>
        <div className="h-64 rounded-xl bg-white border border-[#D4A33D]/35 animate-pulse" />
      </ParticipantShell>
    );
  }

  return (
    <ParticipantShell userName={user?.fullName}>
      <div className="space-y-8">
        {/* Welcome */}
        <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/40 shadow-editorial flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E741E]">
              PARTICIPANT DASHBOARD
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B] mt-1">
              Welcome, {user?.fullName || 'Participant'}!
            </h1>
            <p className="text-sm text-[#57534E] mt-1">Your sweet journey starts here.</p>
          </div>
          {registration?.status === 'CONFIRMED' && registration?.paymentStatus === 'PAID' ? (
            <Link
              href="/dashboard/pass"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#65000B] text-[#F8F5EF] text-sm font-semibold min-h-[44px] shrink-0"
            >
              <Ticket className="w-4 h-4 text-[#D4A33D]" />
              <span>View Digital Event Pass</span>
            </Link>
          ) : (
            <Link
              href={registration ? '/payment' : '/contestant/register'}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#B50918] text-[#F8F5EF] text-sm font-semibold min-h-[44px] shrink-0"
            >
              <span>{registration ? 'Complete Payment (₹100)' : 'Register for Cake Thiruvila'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Empty State or Summary Grid */}
        {!registration ? (
          <div className="bg-white rounded-xl p-8 border border-[#D4A33D]/35 text-center space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#65000B]">
              No Active Registration Yet
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] max-w-md mx-auto">
              Your journey begins here. Register for Cake Thiruvila to access your event details.
            </p>
            <Link
              href="/contestant/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B50918] text-[#F8F5EF] text-sm font-semibold min-h-[44px]"
            >
              <span>Register for Cake Thiruvila • ₹100</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-white p-5 rounded-xl border border-[#D4A33D]/35 space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#57534E]">
                Registered Event
              </span>
              <p className="font-serif text-lg font-bold text-[#65000B]">
                {event?.name || 'Cake Thiruvila'}
              </p>
              <p className="text-xs text-[#9E741E]">{registration.categoryName}</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-[#D4A33D]/35 space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#57534E]">
                Registration ID &amp; Status
              </span>
              <p className="font-mono text-lg font-bold text-[#65000B]">
                {registration.registrationCode}
              </p>
              <p className="text-xs font-semibold text-[#292929]">Status: {registration.status}</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-[#D4A33D]/35 space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#57534E]">
                Payment Status
              </span>
              <p className="font-serif text-lg font-bold text-[#65000B]">
                {registration.paymentStatus}
              </p>
              <p className="text-xs text-[#57534E] flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5 text-[#D4A33D]" />
                <span>Fee: ₹{(registration.feePaise / 100).toFixed(2)}</span>
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-[#D4A33D]/35 space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#57534E]">Event Date</span>
              <p className="font-serif text-lg font-bold text-[#292929] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#65000B]" />
                <span>{event?.eventDate || 'To Be Announced'}</span>
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-[#D4A33D]/35 space-y-1 sm:col-span-2">
              <span className="text-xs uppercase tracking-wider text-[#57534E]">Event Venue</span>
              <p className="font-serif text-lg font-bold text-[#292929] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#65000B]" />
                <span>{event?.venueName || 'To Be Announced'}</span>
              </p>
            </div>
          </div>
        )}

        {/* Latest Announcements */}
        <section className="bg-white rounded-xl p-6 border border-[#D4A33D]/35 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-[#65000B] flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#D4A33D]" />
              <span>Latest Announcements</span>
            </h2>
            <Link href="/dashboard/notifications" className="text-xs font-semibold text-[#B50918] hover:underline">
              View All
            </Link>
          </div>

          {announcements.length === 0 ? (
            <p className="text-sm text-[#57534E]">No announcements at this time.</p>
          ) : (
            <div className="space-y-3">
              {announcements.slice(0, 3).map((ann) => (
                <div
                  key={ann.id}
                  className="p-4 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/25 space-y-1"
                >
                  <p className="font-serif font-bold text-[#65000B]">{ann.title}</p>
                  <p className="text-sm text-[#57534E]">{ann.message}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </ParticipantShell>
  );
}
