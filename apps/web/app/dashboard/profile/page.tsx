'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ParticipantShell } from '@/components/ParticipantShell';

export default function ParticipantProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetch('/api/auth/session')
      .then((r) => r.json())
      .then((d) => {
        if (!d?.authenticated) {
          router.push('/login?next=/dashboard/profile');
          return;
        }
        setUser(d.user);
      });
  }, [router]);

  return (
    <ParticipantShell userName={user?.fullName}>
      <div className="space-y-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">My Profile</h1>
        <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/40 shadow-editorial max-w-xl space-y-4 text-sm">
          <div>
            <span className="block text-xs text-[#57534E]">Full Name</span>
            <span className="font-semibold text-base">{user?.fullName || '-'}</span>
          </div>
          <div>
            <span className="block text-xs text-[#57534E]">Verified Mobile Number</span>
            <span className="font-semibold">+91 {user?.phone || '-'}</span>
          </div>
          <div>
            <span className="block text-xs text-[#57534E]">Email Address</span>
            <span>{user?.email || 'Not provided'}</span>
          </div>
          <div>
            <span className="block text-xs text-[#57534E]">Account Role</span>
            <span className="uppercase text-xs font-semibold text-[#65000B]">
              {user?.role || 'PARTICIPANT'}
            </span>
          </div>
        </div>
      </div>
    </ParticipantShell>
  );
}
