'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import type { ContactEnquiry } from '@/lib/types';

export default function AdminEnquiriesPage() {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);

  const load = () => {
    fetch('/api/enquiries')
      .then((r) => {
        if (r.status === 401 || r.status === 403) {
          router.push('/admin/login');
          return null;
        }
        return r.json();
      })
      .then((d) => {
        if (d?.enquiries) setEnquiries(d.enquiries);
      });
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (enquiryId: string, status: string) => {
    await fetch('/api/enquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enquiryId, status }),
    });
    load();
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Enquiry Management
        </h1>

        {enquiries.length === 0 ? (
          <div className="bg-white rounded-xl p-8 border border-[#D4A33D]/35 text-sm text-[#57534E]">
            No contact enquiries submitted yet.
          </div>
        ) : (
          <div className="space-y-4">
            {enquiries.map((eq) => (
              <div
                key={eq.id}
                className="bg-white rounded-xl p-6 border border-[#D4A33D]/40 shadow-editorial space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-lg font-bold text-[#65000B]">{eq.subject}</h2>
                    <p className="text-xs text-[#57534E]">
                      {eq.fullName} • {eq.phone} • {eq.email} ({eq.category})
                    </p>
                  </div>
                  <select
                    value={eq.status}
                    onChange={(e) => updateStatus(eq.id, e.target.value)}
                    className="px-3 py-1.5 rounded border border-[#D4A33D]/50 text-xs bg-[#F8F5EF]"
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="RESOLVED">RESOLVED</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                </div>
                <p className="text-sm text-[#292929] leading-relaxed">{eq.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
