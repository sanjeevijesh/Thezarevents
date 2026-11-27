'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Download } from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import type { PaymentTransaction } from '@/lib/types';

export default function AdminPaymentsPage() {
  const router = useRouter();
  const [payments, setPayments] = useState<PaymentTransaction[]>([]);
  const [loading, setLoading] = useState(true);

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
        if (d?.success) setPayments(d.payments || []);
      })
      .finally(() => setLoading(false));
  }, [router]);

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
            Payment Management
          </h1>
          <a
            href="/api/admin/overview?export=payments"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#65000B] text-[#F8F5EF] text-xs font-semibold min-h-[40px]"
          >
            <Download className="w-4 h-4 text-[#D4A33D]" />
            <span>Export Payments CSV</span>
          </a>
        </div>

        <div className="bg-white rounded-xl border border-[#D4A33D]/40 overflow-x-auto shadow-editorial">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#57534E]">Loading payments...</div>
          ) : payments.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#57534E]">
              No payment transactions recorded yet.
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-[#65000B] text-[#F8F5EF] text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Reg ID</th>
                  <th className="px-4 py-3">Participant</th>
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Payment ID</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Verified Via</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4A33D]/20">
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-[#65000B]">
                      {p.registrationCode}
                    </td>
                    <td className="px-4 py-3">{p.participantName}</td>
                    <td className="px-4 py-3 font-mono text-xs">{p.gatewayOrderId}</td>
                    <td className="px-4 py-3 font-mono text-xs">{p.gatewayPaymentId || '-'}</td>
                    <td className="px-4 py-3 font-semibold">₹{(p.amountPaise / 100).toFixed(2)}</td>
                    <td className="px-4 py-3 text-xs font-semibold">{p.status}</td>
                    <td className="px-4 py-3 text-xs">{p.verifiedVia || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
