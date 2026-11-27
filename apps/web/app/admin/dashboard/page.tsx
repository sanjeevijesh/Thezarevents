'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import type { EventRegistration, PaymentTransaction } from '@/lib/types';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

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
        if (d?.success) setData(d);
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading || !data) {
    return (
      <AdminShell>
        <div className="h-64 rounded-xl bg-white border border-[#D4A33D]/35 animate-pulse" />
      </AdminShell>
    );
  }

  const s = data.stats;
  const kpis = [
    { label: 'Total Registrations', value: s.totalRegistrations },
    { label: 'Confirmed Participants', value: s.confirmedParticipants },
    { label: 'Pending Registrations', value: s.pendingRegistrations },
    { label: 'Successful Payments', value: s.successfulPayments },
    { label: 'Failed / Pending Payments', value: `${s.failedPayments} / ${s.pendingPayments}` },
    { label: 'Gross Revenue', value: `₹${(s.grossRevenuePaise / 100).toFixed(2)}` },
    { label: 'Refund Totals', value: `₹${(s.refundTotalPaise / 100).toFixed(2)}` },
    { label: 'Event Attendance', value: s.attendanceCount },
  ];

  return (
    <AdminShell>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E741E]">
              OPERATIONS OVERVIEW
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
              Cake Thiruvila Command Center
            </h1>
          </div>
          <Link
            href="/admin/scanner"
            className="px-5 py-2.5 rounded-md bg-[#B50918] text-[#F8F5EF] text-sm font-semibold min-h-[44px] inline-flex items-center"
          >
            Open QR Scanner
          </Link>
        </div>

        {/* Real Database KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((k) => (
            <div
              key={k.label}
              className="bg-white p-5 rounded-xl border border-[#D4A33D]/35 shadow-editorial"
            >
              <span className="block text-xs text-[#57534E]">{k.label}</span>
              <span className="font-serif text-2xl font-bold text-[#65000B] mt-1 block">
                {k.value}
              </span>
            </div>
          ))}
        </div>

        {/* Registrations by Category */}
        <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/35 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#65000B]">
            Registrations by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(data.byCategory || []).map((c: any) => (
              <div key={c.id} className="p-4 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/25">
                <p className="text-sm font-semibold text-[#292929]">{c.name}</p>
                <p className="font-serif text-2xl font-bold text-[#65000B] mt-1">{c.count}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Registrations & Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/35 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold text-[#65000B]">Recent Registrations</h2>
              <Link href="/admin/participants" className="text-xs font-semibold text-[#B50918]">
                View All
              </Link>
            </div>
            {(data.registrations || []).length === 0 ? (
              <p className="text-sm text-[#57534E]">No registrations recorded yet.</p>
            ) : (
              <div className="space-y-2.5">
                {data.registrations.slice(0, 5).map((r: EventRegistration) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-[#F8F5EF] text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#292929]">{r.fullName}</p>
                      <p className="font-mono text-xs text-[#65000B]">{r.registrationCode}</p>
                    </div>
                    <span className="text-xs font-semibold">{r.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/35 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold text-[#65000B]">Recent Transactions</h2>
              <Link href="/admin/payments" className="text-xs font-semibold text-[#B50918]">
                View All
              </Link>
            </div>
            {(data.payments || []).length === 0 ? (
              <p className="text-sm text-[#57534E]">No transactions recorded yet.</p>
            ) : (
              <div className="space-y-2.5">
                {data.payments.slice(0, 5).map((p: PaymentTransaction) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-[#F8F5EF] text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#292929]">{p.participantName}</p>
                      <p className="font-mono text-xs text-[#57534E]">{p.gatewayOrderId}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#65000B]">
                      ₹{(p.amountPaise / 100).toFixed(2)} • {p.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
