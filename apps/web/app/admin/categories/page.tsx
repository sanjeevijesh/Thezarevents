'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import type { EventCategory } from '@/lib/types';

export default function AdminCategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<EventCategory[]>([]);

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
        if (d?.categories) setCategories(d.categories);
      });
  };

  useEffect(() => {
    load();
  }, []);

  const toggle = async (categoryId: string, field: 'isPublished' | 'registrationOpen', value: boolean) => {
    await fetch('/api/admin/overview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'TOGGLE_CATEGORY',
        payload: { categoryId, [field]: value },
      }),
    });
    load();
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Category Management
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-xl p-6 border border-[#D4A33D]/40 shadow-editorial space-y-4"
            >
              <div>
                <h2 className="font-serif text-xl font-bold text-[#65000B]">{cat.name}</h2>
                <p className="text-sm text-[#57534E] mt-1">{cat.description}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => toggle(cat.id, 'isPublished', !cat.isPublished)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold border cursor-pointer ${
                    cat.isPublished
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-gray-100 border-gray-300 text-gray-700'
                  }`}
                >
                  {cat.isPublished ? 'Published' : 'Unpublished'}
                </button>
                <button
                  type="button"
                  onClick={() => toggle(cat.id, 'registrationOpen', !cat.registrationOpen)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold border cursor-pointer ${
                    cat.registrationOpen
                      ? 'bg-[#65000B] border-[#65000B] text-[#F8F5EF]'
                      : 'bg-gray-100 border-gray-300 text-gray-700'
                  }`}
                >
                  {cat.registrationOpen ? 'Registration Open' : 'Registration Closed'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
