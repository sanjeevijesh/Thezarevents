'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import type { Announcement } from '@/lib/types';

export default function AdminAnnouncementsPage() {
  const router = useRouter();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'PUBLISHED' | 'DRAFT'>('PUBLISHED');

  const load = () => {
    fetch('/api/admin/overview')
      .then((r) => {
        if (r.status === 401 || r.status === 403) {
          router.push('/admin/login');
          return null;
        }
        return r.json();
      })
      .then((d) => {
        if (d?.announcements) setAnnouncements(d.announcements);
      });
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;
    await fetch('/api/admin/overview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'CREATE_ANNOUNCEMENT',
        payload: { title, message, status, isPinned: true },
      }),
    });
    setTitle('');
    setMessage('');
    load();
  };

  return (
    <AdminShell>
      <div className="space-y-8 max-w-3xl">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Announcement Management
        </h1>

        <form
          onSubmit={handleCreate}
          className="bg-white rounded-xl p-6 border border-[#D4A33D]/40 shadow-editorial space-y-4"
        >
          <h2 className="font-serif text-lg font-bold text-[#65000B]">Publish Announcement</h2>
          <input
            type="text"
            required
            placeholder="Announcement title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 text-sm"
          />
          <textarea
            required
            rows={3}
            placeholder="Announcement message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 text-sm"
          />
          <div className="flex items-center gap-3">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 text-sm"
            >
              <option value="PUBLISHED">PUBLISHED</option>
              <option value="DRAFT">DRAFT</option>
            </select>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-md bg-[#65000B] text-[#F8F5EF] text-sm font-semibold cursor-pointer"
            >
              Save Announcement
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {announcements.map((a) => (
            <div
              key={a.id}
              className="bg-white rounded-xl p-5 border border-[#D4A33D]/35 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif font-bold text-[#65000B]">{a.title}</h3>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-[#F8F5EF] border border-[#D4A33D]/40">
                  {a.status}
                </span>
              </div>
              <p className="text-sm text-[#57534E]">{a.message}</p>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
