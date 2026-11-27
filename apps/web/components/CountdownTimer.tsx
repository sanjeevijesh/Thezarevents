'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, Sparkles } from 'lucide-react';

interface CountdownTimerProps {
  eventDate?: string | null;
  eventStartTime?: string | null;
  status?: string;
}

export function CountdownTimer({ eventDate, eventStartTime, status }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    phase: 'UPCOMING' | 'STARTED' | 'TBA';
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0, phase: eventDate ? 'UPCOMING' : 'TBA' });

  useEffect(() => {
    if (!eventDate) {
      setTimeLeft((prev) => ({ ...prev, phase: 'TBA' }));
      return;
    }

    const timePart = eventStartTime && /^\d{2}:\d{2}/.test(eventStartTime) ? eventStartTime : '09:00:00';
    const targetIso = `${eventDate}T${timePart}+05:30`;
    const targetMs = new Date(targetIso).getTime();

    if (Number.isNaN(targetMs)) {
      setTimeLeft((prev) => ({ ...prev, phase: 'TBA' }));
      return;
    }

    const tick = () => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, phase: 'STARTED' });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        phase: 'UPCOMING',
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [eventDate, eventStartTime]);

  if (status === 'COMPLETED') {
    return (
      <div className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#65000B]/10 border border-[#D4A33D]/50 text-[#65000B] font-medium text-sm">
        <Sparkles className="w-4 h-4 text-[#D4A33D]" />
        <span>Cake Thiruvila has concluded. Thank you for celebrating with THEZAR.</span>
      </div>
    );
  }

  if (timeLeft.phase === 'TBA') {
    return (
      <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-lg bg-white border border-[#D4A33D]/45 shadow-editorial text-center space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#65000B]">
          <Calendar className="w-4 h-4 text-[#D4A33D]" />
          <span>Official Date Announcement</span>
        </div>
        <p className="font-serif text-xl sm:text-2xl font-bold text-[#292929]">
          Kovilpatti • Official Date To Be Announced
        </p>
        <p className="text-sm text-[#57534E]">
          Registrations for Cake Thiruvila (Kovilpatti) are currently open for ₹100. Once the official date is published (Asia/Kolkata), the live countdown will appear here.
        </p>
      </div>
    );
  }

  if (timeLeft.phase === 'STARTED') {
    return (
      <div className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#65000B] text-[#F8F5EF] border border-[#D4A33D] font-medium text-sm">
        <Sparkles className="w-4 h-4 text-[#D4A33D]" />
        <span>The Sweetest Celebration Has Begun!</span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto">
      {units.map((u) => (
        <div
          key={u.label}
          className="bg-white border border-[#D4A33D]/45 rounded-lg p-4 sm:p-5 text-center shadow-editorial"
        >
          <span className="block font-serif text-3xl sm:text-4xl font-bold text-[#65000B] tabular-nums">
            {String(u.value).padStart(2, '0')}
          </span>
          <span className="block text-xs uppercase tracking-[0.18em] text-[#57534E] mt-1">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
