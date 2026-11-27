'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Download } from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import type { EventCategory, EventRegistration } from '@/lib/types';

export default function AdminParticipantsPage() {
  const router = useRouter();
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [categories, setCategories] = useState<EventCategory[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [catFilter, setCatFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    fetch('/api/admin/overview')
      .then((r) => {
        if (r.status === 401 || r.status === 403) {
          router.push('/admin/login');
          return null;
        }
        return r.json();
      })
      .then((d) => {
        if (d?.success) {
          setRegistrations(d.registrations || []);
          setCategories(d.categories || []);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateEligibility = async (registrationId: string, eligibilityStatus: string) => {
    await fetch('/api/admin/overview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'UPDATE_ELIGIBILITY',
        payload: { registrationId, eligibilityStatus },
      }),
    });
    loadData();
  };

  const filtered = registrations.filter((r) => {
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      r.fullName.toLowerCase().includes(q) ||
      r.phone.includes(q) ||
      r.registrationCode.toLowerCase().includes(q);
    const matchStatus = statusFilter === 'ALL' || r.status === statusFilter;
    const matchCat = catFilter === 'ALL' || r.categoryId === catFilter;
    return matchSearch && matchStatus && matchCat;
  });

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
            Participant Management
          </h1>
          <a
            href="/api/admin/overview?export=registrations"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#65000B] text-[#F8F5EF] text-xs font-semibold min-h-[40px]"
          >
            <Download className="w-4 h-4 text-[#D4A33D]" />
            <span>Export CSV</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#57534E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, or ID..."
              className="w-full pl-10 pr-3 py-2.5 rounded-md bg-white border border-[#D4A33D]/45 text-sm"
            />
          </div>
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="px-3 py-2.5 rounded-md bg-white border border-[#D4A33D]/45 text-sm"
          >
            <option value="ALL">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2.5 rounded-md bg-white border border-[#D4A33D]/45 text-sm"
          >
            <option value="ALL">All Statuses</option>
            <option value="CONFIRMED">CONFIRMED</option>
            <option value="PENDING_PAYMENT">PENDING_PAYMENT</option>
            <option value="DRAFT">DRAFT</option>
          </select>
        </div>

        <div className="bg-white rounded-xl border border-[#D4A33D]/40 overflow-x-auto shadow-editorial">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#57534E]">Loading participants...</div>
          ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#57534E]">No participants found.</div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-[#65000B] text-[#F8F5EF] text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Reg ID</th>
                  <th className="px-4 py-3">Participant</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3">Eligibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4A33D]/20">
                {filtered.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-[#65000B]">
                      {r.registrationCode}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold">{r.fullName}</p>
                      <p className="text-xs text-[#57534E]">
                        +91 {r.phone} • {r.district}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs">{r.categoryName || '-'}</td>
                    <td className="px-4 py-3 text-xs font-semibold">{r.status}</td>
                    <td className="px-4 py-3 text-xs font-semibold">{r.paymentStatus}</td>
                    <td className="px-4 py-3">
                      <select
                        value={r.eligibilityStatus}
                        onChange={(e) => updateEligibility(r.id, e.target.value)}
                        className="px-2 py-1 rounded border border-[#D4A33D]/50 text-xs bg-[#F8F5EF]"
                      >
                        <option value="PENDING_REVIEW">PENDING_REVIEW</option>
                        <option value="APPROVED">APPROVED</option>
                        <option value="FLAGGED">FLAGGED</option>
                      </select>
                    </td>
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
