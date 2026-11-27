'use client';

import React from 'react';
import { Download } from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';

export default function AdminReportsPage() {
  return (
    <AdminShell>
      <div className="space-y-6 max-w-3xl">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Reports &amp; Exports
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/40 shadow-editorial space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#65000B]">
              Participant Registrations CSV
            </h2>
            <p className="text-sm text-[#57534E]">
              Export all Cake Thiruvila participant registrations with IDs, categories, statuses and
              fee records.
            </p>
            <a
              href="/api/admin/overview?export=registrations"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#65000B] text-[#F8F5EF] text-sm font-semibold"
            >
              <Download className="w-4 h-4 text-[#D4A33D]" />
              <span>Download Registrations CSV</span>
            </a>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#D4A33D]/40 shadow-editorial space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#65000B]">
              Payment Transactions CSV
            </h2>
            <p className="text-sm text-[#57534E]">
              Export payment gateway order IDs, transaction IDs, verification channels and ₹100 fee
              totals.
            </p>
            <a
              href="/api/admin/overview?export=payments"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#B50918] text-[#F8F5EF] text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              <span>Download Payments CSV</span>
            </a>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
