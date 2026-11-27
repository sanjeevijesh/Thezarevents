'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import type { GalleryImage } from '@/lib/types';

export default function AdminGalleryPage() {
  const router = useRouter();
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('Cake Creations');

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
        if (d?.gallery) setGallery(d.gallery);
      });
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !imageUrl) return;
    await fetch('/api/admin/overview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'ADD_GALLERY_IMAGE',
        payload: { title, imageUrl, category, isPromotional: false },
      }),
    });
    setTitle('');
    setImageUrl('');
    load();
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          Gallery Management
        </h1>

        <form
          onSubmit={handleAdd}
          className="bg-white rounded-xl p-6 border border-[#D4A33D]/40 shadow-editorial grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
        >
          <div className="space-y-1">
            <label className="text-xs font-semibold block">Image Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded border border-[#D4A33D]/50 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold block">Image Path / URL</label>
            <input
              type="text"
              required
              placeholder="/images/cake-thiruvila/..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3 py-2 rounded border border-[#D4A33D]/50 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold block">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded border border-[#D4A33D]/50 text-sm"
            >
              <option value="Cake Creations">Cake Creations</option>
              <option value="Baking Moments">Baking Moments</option>
              <option value="Cake Art">Cake Art</option>
              <option value="Event Highlights">Event Highlights</option>
            </select>
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-md bg-[#65000B] text-[#F8F5EF] text-sm font-semibold cursor-pointer"
          >
            Add Image
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {gallery.map((g) => (
            <div key={g.id} className="bg-white rounded-xl overflow-hidden border border-[#D4A33D]/35">
              <img src={g.imageUrl} alt={g.title} className="w-full h-44 object-cover" />
              <div className="p-3.5">
                <p className="font-serif text-sm font-bold text-[#65000B]">{g.title}</p>
                <p className="text-xs text-[#57534E]">{g.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
