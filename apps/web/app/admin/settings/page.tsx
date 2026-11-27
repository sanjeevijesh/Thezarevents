'use client';

import React from 'react';
import { AdminShell } from '@/components/AdminShell';
import { CAKE_THIRUVILA_CONFIG, THEZAR_BRAND } from '@/lib/brand';

export default function AdminSettingsPage() {
  return (
    <AdminShell>
      <div className="space-y-6 max-w-2xl">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Admin Settings &amp; Configuration
        </h1>

        <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/40 shadow-editorial space-y-4 text-sm">
          <div>
            <span className="text-xs text-[#57534E] block">Permanent Organization Brand</span>
            <span className="font-semibold">{THEZAR_BRAND.fullName}</span>
          </div>
          <div>
            <span className="text-xs text-[#57534E] block">Featured Event</span>
            <span className="font-semibold">
              {CAKE_THIRUVILA_CONFIG.name} ({CAKE_THIRUVILA_CONFIG.tamilName})
            </span>
          </div>
          <div>
            <span className="text-xs text-[#57534E] block">Server-Enforced Registration Fee</span>
            <span className="font-semibold">
              {CAKE_THIRUVILA_CONFIG.feeDisplayExact} ({CAKE_THIRUVILA_CONFIG.feePaise} paise)
            </span>
          </div>
          <div>
            <span className="text-xs text-[#57534E] block">Event Timezone</span>
            <span>{CAKE_THIRUVILA_CONFIG.timezone}</span>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
