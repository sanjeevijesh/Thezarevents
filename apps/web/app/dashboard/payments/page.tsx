'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ParticipantShell } from '@/components/ParticipantShell';
import type { PaymentTransaction } from '@/lib/types';

export default function PaymentHistoryPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [payments, setPayments] = useState<PaymentTransaction[]>([]);

  useEffect(() => {
    fetch('/api/registrations')
      .then((r) => {
        if (r.status === 401) {
          router.push('/login?next=/dashboard/payments');
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (data?.payments) setPayments(data.payments);
      })
      .finally(() => setLoading(false));
  }, [router]);

  return (
    <ParticipantShell>
      <div className="space-y-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Payment History
        </h1>

        {loading ? (
          <div className="h-48 rounded-xl bg-white border border-[#D4A33D]/35 animate-pulse" />
        ) : payments.length === 0 ? (
          <div className="bg-white rounded-xl p-8 border border-[#D4A33D]/35 text-center text-sm text-[#57534E]">
            No payment transactions recorded yet.
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-[#D4A33D]/40 overflow-x-auto shadow-editorial">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#65000B] text-[#F8F5EF] text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Transaction ID</th>
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4A33D]/20">
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-mono text-xs">
                      {p.gatewayPaymentId || '-'}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{p.gatewayOrderId}</td>
                    <td className="px-4 py-3 font-semibold text-[#65000B]">
                      ₹{(p.amountPaise / 100).toFixed(2)}
                    </td>
                    <td className="px-4 py-3 font-semibold">{p.status}</td>
                    <td className="px-4 py-3 text-xs text-[#57534E]">
                      {new Date(p.paidAt || p.createdAt).toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ParticipantShell>
  );
}
