'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ParticipantShell } from '@/components/ParticipantShell';
import type { EventRegistration } from '@/lib/types';

export default function MyRegistrationPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [reg, setReg] = useState<EventRegistration | null>(null);

  useEffect(() => {
    fetch('/api/registrations')
      .then((r) => {
        if (r.status === 401) {
          router.push('/login?next=/dashboard/registration');
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (data) setReg(data.registrations?.[0] || null);
      })
      .finally(() => setLoading(false));
  }, [router]);

  return (
    <ParticipantShell userName={reg?.fullName}>
      <div className="space-y-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          My Registration
        </h1>

        {loading ? (
          <div className="h-48 rounded-xl bg-white border border-[#D4A33D]/35 animate-pulse" />
        ) : !reg ? (
          <div className="bg-white rounded-xl p-8 border border-[#D4A33D]/35 text-center space-y-4">
            <p className="text-sm text-[#57534E]">
              You have not started a Cake Thiruvila registration yet.
            </p>
            <Link
              href="/contestant/register"
              className="inline-flex items-center px-6 py-3 rounded-md bg-[#B50918] text-[#F8F5EF] text-sm font-semibold"
            >
              Register Now • ₹100
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/40 shadow-editorial space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4A33D]/25 pb-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#57534E] block">
                  Registration ID
                </span>
                <span className="font-mono text-xl font-bold text-[#65000B]">
                  {reg.registrationCode}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded bg-[#F8F5EF] border border-[#D4A33D]/40 text-xs font-semibold text-[#65000B]">
                  {reg.status}
                </span>
                <span className="px-3 py-1 rounded bg-[#F8F5EF] border border-[#D4A33D]/40 text-xs font-semibold text-[#292929]">
                  Payment: {reg.paymentStatus}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="block text-xs text-[#57534E]">Full Name</span>
                <span className="font-semibold">{reg.fullName}</span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Category</span>
                <span className="font-semibold">{reg.categoryName || 'General'}</span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Mobile Number</span>
                <span>+91 {reg.phone}</span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Email</span>
                <span>{reg.email}</span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Location</span>
                <span>
                  {reg.city}, {reg.district}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Cake Title</span>
                <span>{reg.cakeName || '-'}</span>
              </div>
            </div>

            {reg.paymentStatus !== 'PAID' && (
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/contestant/register"
                  className="px-5 py-2.5 rounded-md border border-[#65000B] text-[#65000B] text-sm font-semibold"
                >
                  Edit Registration
                </Link>
                <Link
                  href="/payment"
                  className="px-5 py-2.5 rounded-md bg-[#B50918] text-[#F8F5EF] text-sm font-semibold"
                >
                  Pay ₹100 Now
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </ParticipantShell>
  );
}
