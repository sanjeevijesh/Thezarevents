'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import type { ThezarEvent } from '@/lib/types';

export default function AdminEventsPage() {
  const router = useRouter();
  const [event, setEvent] = useState<ThezarEvent | null>(null);
  const [eventDate, setEventDate] = useState('');
  const [venueName, setVenueName] = useState('');
  const [status, setStatus] = useState('REGISTRATION_OPEN');
  const [announcementBarText, setAnnouncementBarText] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch('/api/admin/overview')
      .then((r) => {
        if (r.status === 401 || r.status === 403) {
          router.push('/admin/login');
          return null;
        }
        return r.json();
      })
      .then((d) => {
        if (d?.events) {
          const ct = d.events.find((e: ThezarEvent) => e.isFeatured) || d.events[0];
          if (ct) {
            setEvent(ct);
            setEventDate(ct.eventDate || '');
            setVenueName(ct.venueName || '');
            setStatus(ct.status);
            setAnnouncementBarText(ct.announcementBarText || '');
          }
        }
      });
  }, [router]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const res = await fetch('/api/events', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventId: event?.id,
        eventDate: eventDate || null,
        venueName: venueName || null,
        status,
        announcementBarText,
      }),
    });
    if (res.ok) setSaved(true);
  };

  return (
    <AdminShell>
      <div className="space-y-6 max-w-2xl">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Event Configuration: Cake Thiruvila
        </h1>

        <form
          onSubmit={handleSave}
          className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/40 shadow-editorial space-y-4"
        >
          {saved && (
            <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Event configuration updated!</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold">Official Event Date (YYYY-MM-DD, leave blank for TBA)</label>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold">Official Venue (leave blank for TBA)</label>
            <input
              type="text"
              value={venueName}
              onChange={(e) => setVenueName(e.target.value)}
              placeholder="To Be Announced"
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold">Event Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 text-sm"
            >
              <option value="UPCOMING">UPCOMING</option>
              <option value="REGISTRATION_OPEN">REGISTRATION_OPEN</option>
              <option value="REGISTRATION_CLOSED">REGISTRATION_CLOSED</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold">Top Announcement Bar Text</label>
            <input
              type="text"
              value={announcementBarText}
              onChange={(e) => setAnnouncementBarText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 text-sm"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-md bg-[#65000B] text-[#F8F5EF] text-sm font-semibold cursor-pointer min-h-[44px]"
          >
            Save Event Settings
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
