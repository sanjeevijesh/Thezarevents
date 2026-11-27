'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import type { GalleryImage } from '@/lib/types';

const FILTERS = ['All', 'Cake Creations', 'Baking Moments', 'Cake Art', 'Event Highlights'] as const;

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/events')
      .then((r) => r.json())
      .then((d) => {
        if (d?.gallery) setImages(d.gallery);
      });
  }, []);

  const filtered =
    activeFilter === 'All'
      ? images
      : images.filter((img) => img.category === activeFilter);

  const handleNext = useCallback(() => {
    if (lightboxIdx === null || filtered.length === 0) return;
    setLightboxIdx((lightboxIdx + 1) % filtered.length);
  }, [lightboxIdx, filtered.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIdx === null || filtered.length === 0) return;
    setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
  }, [lightboxIdx, filtered.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, handleNext, handlePrev]);

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <section className="bg-[#65000B] text-[#F8F5EF] border-b-2 border-[#D4A33D]/50 py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A33D]">
              CAKE THIRUVILA GALLERY
            </p>
            <h1
              className="font-serif font-bold leading-tight"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
            >
              Every Creation Has a Story
            </h1>
            <p className="text-base sm:text-lg text-[#F8F5EF]/85 max-w-2xl mx-auto">
              A visual celebration of imagination, craftsmanship and the joy of baking.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <Breadcrumbs items={[{ label: 'Gallery' }]} />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveFilter(cat);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-colors min-h-[40px] cursor-pointer ${
                    activeFilter === cat
                      ? 'bg-[#65000B] text-[#F8F5EF] border-[#65000B]'
                      : 'bg-white text-[#292929] border-[#D4A33D]/40 hover:border-[#65000B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#57534E]">
              Note: Pre-event showcase visuals are labelled as promotional inspiration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group text-left bg-white rounded-xl overflow-hidden border border-[#D4A33D]/35 shadow-editorial hover:border-[#65000B] transition-all cursor-pointer"
              >
                <div className="h-64 overflow-hidden bg-[#F2ECE1]">
                  <img
                    src={img.imageUrl}
                    alt={img.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#9E741E]">
                    {img.isPromotional ? 'Promotional Showcase' : img.category}
                  </span>
                  <h2 className="font-serif text-base font-bold text-[#65000B]">{img.title}</h2>
                  {img.caption && (
                    <p className="text-xs text-[#57534E] line-clamp-2">{img.caption}</p>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="bg-[#65000B] text-[#F8F5EF] rounded-xl p-7 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#D4A33D]/40">
            <div>
              <h2 className="font-heading text-xl font-bold">Inspired by What You See?</h2>
              <p className="text-sm text-[#F8F5EF]/80">
                Bring your own signature cake creation to Cake Thiruvila and register online for ₹100.
              </p>
            </div>
            <Link
              href="/contestant/register"
              className="btn-royal-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold border border-[#D4A33D]/40 shrink-0 min-h-[44px]"
            >
              <span>Register Now • ₹100</span>
            </Link>
          </div>
        </div>

        {/* Lightbox */}
        {lightboxIdx !== null && filtered[lightboxIdx] && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX;
              if (endX - touchStartX > 50) handlePrev();
              if (touchStartX - endX > 50) handleNext();
              setTouchStartX(null);
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer min-w-[44px] min-h-[44px]"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer min-w-[44px] min-h-[44px]"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="max-w-4xl w-full space-y-4 text-center">
              <img
                src={filtered[lightboxIdx].imageUrl}
                alt={filtered[lightboxIdx].title}
                className="max-h-[75vh] w-auto mx-auto rounded-lg border border-[#D4A33D]/50 object-contain"
              />
              <div className="text-[#F8F5EF] space-y-1 px-4">
                <p className="font-serif text-lg font-bold">{filtered[lightboxIdx].title}</p>
                {filtered[lightboxIdx].caption && (
                  <p className="text-sm text-[#F8F5EF]/80">{filtered[lightboxIdx].caption}</p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer min-w-[44px] min-h-[44px]"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
