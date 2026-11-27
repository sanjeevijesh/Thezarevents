'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ParticipantShell } from '@/components/ParticipantShell';
import { DigitalEventPass } from '@/components/DigitalEventPass';
import type { EventPass, EventRegistration, ThezarEvent } from '@/lib/types';

export default function ParticipantPassPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [reg, setReg] = useState<EventRegistration | null>(null);
  const [pass, setPass] = useState<EventPass | null>(null);
  const [event, setEvent] = useState<ThezarEvent | null>(null);

  useEffect(() => {
    Promise.all([
      fetch('/api/registrations').then((r) => {
        if (r.status === 401) {
          router.push('/login?next=/dashboard/pass');
          return null;
        }
        return r.json();
      }),
      fetch('/api/events').then((r) => r.json()),
    ])
      .then(([regData, evtData]) => {
        if (regData) {
          setReg(regData.registrations?.[0] || null);
          setPass(regData.passes?.[0] || null);
        }
        setEvent(evtData?.featuredEvent || null);
      })
      .finally(() => setLoading(false));
  }, [router]);

  return (
    <ParticipantShell userName={reg?.fullName}>
      <div className="space-y-6">
        <div className="no-print">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
            My Digital Event Pass
          </h1>
          <p className="text-sm text-[#57534E]">
            Present this verified QR pass at the Cake Thiruvila registration desk.
          </p>
        </div>

        {loading ? (
          <div className="h-72 rounded-xl bg-white border border-[#D4A33D]/35 animate-pulse" />
        ) : reg && pass && reg.paymentStatus === 'PAID' && reg.status === 'CONFIRMED' ? (
          <DigitalEventPass
            participantName={reg.fullName}
            registrationCode={reg.registrationCode}
            categoryName={reg.categoryName}
            eventDate={event?.eventDate}
            venueName={event?.venueName}
            status={reg.status}
            passToken={pass.passToken}
          />
        ) : (
          <div className="bg-white rounded-xl p-8 border border-[#D4A33D]/35 text-center space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#65000B]">
              Digital Pass Not Issued Yet
            </h2>
            <p className="text-sm text-[#57534E] max-w-md mx-auto">
              Your Digital Event Pass is generated once your registration and ₹100 payment are
              confirmed.
            </p>
            <Link
              href={reg ? '/payment' : '/contestant/register'}
              className="inline-flex items-center px-6 py-3 rounded-md bg-[#B50918] text-[#F8F5EF] text-sm font-semibold"
            >
              {reg ? 'Complete ₹100 Payment' : 'Register Now'}
            </Link>
          </div>
        )}
      </div>
    </ParticipantShell>
  );
}
