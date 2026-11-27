'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import type { AttendanceRecord } from '@/lib/types';

export default function AdminAttendancePage() {
  const router = useRouter();
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);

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
        if (d?.attendance) setAttendance(d.attendance);
      });
  }, [router]);

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
            Attendance Management
          </h1>
          <Link
            href="/admin/scanner"
            className="px-4 py-2.5 rounded-md bg-[#B50918] text-[#F8F5EF] text-xs font-semibold"
          >
            Open QR Scanner
          </Link>
        </div>

        <div className="bg-white rounded-xl border border-[#D4A33D]/40 overflow-x-auto shadow-editorial">
          {attendance.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#57534E]">
              No participants checked in yet.
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-[#65000B] text-[#F8F5EF] text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Reg ID</th>
                  <th className="px-4 py-3">Participant</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Checked In At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4A33D]/20">
                {attendance.map((a) => (
                  <tr key={a.id}>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-[#65000B]">
                      {a.registrationCode}
                    </td>
                    <td className="px-4 py-3 font-semibold">{a.participantName}</td>
                    <td className="px-4 py-3 text-xs">{a.categoryName || '-'}</td>
                    <td className="px-4 py-3 text-xs">{a.checkInMethod}</td>
                    <td className="px-4 py-3 text-xs text-[#57534E]">
                      {new Date(a.checkedInAt).toLocaleString('en-IN')}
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
