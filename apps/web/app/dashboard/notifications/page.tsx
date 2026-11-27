'use client';

import React, { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import { ParticipantShell } from '@/components/ParticipantShell';
import type { Announcement } from '@/lib/types';

export default function ParticipantNotificationsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    fetch('/api/events')
      .then((r) => r.json())
      .then((d) => {
        if (d?.announcements) setAnnouncements(d.announcements);
      });
  }, []);

  return (
    <ParticipantShell>
      <div className="space-y-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Notifications &amp; Announcements
        </h1>

        {announcements.length === 0 ? (
          <div className="bg-white rounded-xl p-8 border border-[#D4A33D]/35 text-sm text-[#57534E]">
            No published announcements yet.
          </div>
        ) : (
          <div className="space-y-4">
            {announcements.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-xl p-6 border border-[#D4A33D]/40 shadow-editorial space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-lg font-bold text-[#65000B] flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#D4A33D]" />
                    <span>{a.title}</span>
                  </h2>
                  {a.publishedAt && (
                    <span className="text-xs text-[#57534E]">
                      {new Date(a.publishedAt).toLocaleDateString('en-IN')}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#57534E] leading-relaxed">{a.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </ParticipantShell>
  );
}
