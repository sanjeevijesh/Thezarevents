import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TAMIL_NADU_DISTRICTS } from '@thezar/shared';
import { MapPin, Calendar, Building2, Trophy, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';

export default async function DistrictDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const district = TAMIL_NADU_DISTRICTS.find((d) => d.slug === slug);

  if (!district) {
    notFound();
  }

  const isPilot = district.code === 'TVL';

  return (
    <>
      <Navbar />

      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
        {/* District Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-thezar-navy text-white shadow-card-elevated space-y-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-thezar-gold text-xs font-bold uppercase tracking-wider mb-2">
                <MapPin className="w-4 h-4" />
                Tamil Nadu District Profile
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold">{district.name}</h1>
              <p className="text-gray-300 text-sm mt-1">
                District Code: <span className="font-mono text-thezar-gold font-bold">{district.code}</span> | Zone: {district.zone} | Headquarters: {district.headquarters}
              </p>
            </div>

            {isPilot && (
              <span className="self-start sm:self-auto px-4 py-1.5 rounded-full gold-gradient text-thezar-navy text-xs font-bold uppercase shadow-gold-glow flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Official Pilot District
              </span>
            )}
          </div>

          <div className="pt-4 border-t border-gray-800 flex flex-wrap items-center gap-4">
            <Link
              href="/contestant/register"
              className="px-6 py-2.5 rounded-lg text-xs font-bold gold-gradient text-thezar-navy shadow-gold-glow inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" /> Register in {district.name}
            </Link>
            <Link
              href="/leaderboard"
              className="px-5 py-2.5 rounded-lg text-xs font-semibold border border-gray-700 hover:border-thezar-gold text-white inline-flex items-center gap-1.5"
            >
              <Trophy className="w-4 h-4 text-thezar-gold" /> View District Rankings
            </Link>
          </div>
        </div>

        {/* Active Competitions & Events */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-thezar-navy">Competitions in {district.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-xl shadow-card-elevated border border-gray-100 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-thezar-gold bg-thezar-navy px-2.5 py-0.5 rounded">
                  Culinary Arts
                </span>
                <span className="text-xs text-thezar-success font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Registration Open
                </span>
              </div>
              <h3 className="font-bold text-thezar-navy text-lg">{district.name} Culinary Auditions 2026</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Traditional regional cooking challenges. Top scorers qualify for the district semi-final.
              </p>
              <div className="text-xs text-gray-600 space-y-1 pt-2 border-t border-gray-100">
                <p><strong>Venue:</strong> {isPilot ? 'Nellai Grand Convention Center & Culinary Hall' : `${district.name} District Cultural Center`}</p>
                <p><strong>Audition Window:</strong> Starting Feb 2026</p>
              </div>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-card-elevated border border-gray-100 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                  Festive Feast &amp; Biryani
                </span>
                <span className="text-xs text-amber-600 font-semibold">
                  Round 2: Semi-Finals
                </span>
              </div>
              <h3 className="font-bold text-thezar-navy text-lg">{district.name} Virundhu &amp; Biryani Challenge</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Traditional banana leaf feast and regional biryani authentic spice challenges. Top qualifiers advance to State Arena.
              </p>
              <div className="text-xs text-gray-600 space-y-1 pt-2 border-t border-gray-100">
                <p><strong>Status:</strong> Preliminary qualifiers advance to this round</p>
                <p><strong>Focus:</strong> Taste, aroma balance, and banana leaf presentation</p>
              </div>
            </div>
          </div>
        </div>

        {/* District Venue Details */}
        <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-card-elevated space-y-4">
          <h3 className="text-lg font-bold text-thezar-navy flex items-center gap-2">
            <Building2 className="w-5 h-5 text-thezar-gold" />
            Official District Event Venue
          </h3>
          <div className="text-xs text-gray-600 space-y-1">
            <p className="font-semibold text-thezar-navy text-sm">
              {isPilot ? 'Nellai Grand Convention Center & Culinary Hall' : `${district.name} Main Civic Auditorium`}
            </p>
            <p>
              {isPilot
                ? 'South Bypass Road, Vannarpettai, Tirunelveli, Tamil Nadu 627003'
                : `Near District Collectorate, ${district.headquarters}, Tamil Nadu`}
            </p>
            <p className="text-gray-400">Equipped with commercial culinary demo stations, audience galleries, and audio systems.</p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

