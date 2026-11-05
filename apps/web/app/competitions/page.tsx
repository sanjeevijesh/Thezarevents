import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Utensils, Music, Activity, Flame, ChevronRight, CheckCircle2, Calendar } from 'lucide-react';

const categories = [
  {
    title: 'Culinary Arts & Cooking',
    slug: 'cooking',
    code: 'COOKING',
    icon: Utensils,
    minAge: 14,
    maxAge: 75,
    tag: 'Pilot: Tirunelveli Active',
    rounds: ['Preliminary Audition', 'Mystery Box Semi-Final', 'District Final', 'Chennai Grand Finale'],
    criteria: ['Taste (30%)', 'Presentation (20%)', 'Creativity (20%)', 'Hygiene (15%)', 'Time (15%)'],
    desc: 'Showcase traditional Tamil recipes, district specialties, innovative twists, and authentic spices.',
  },
  {
    title: 'Dance & Choreography',
    slug: 'dancing',
    code: 'DANCING',
    icon: Activity,
    minAge: 8,
    maxAge: 45,
    tag: 'Season 2026',
    rounds: ['Solo/Group Video Auditions', 'District Stage Round', 'District Final', 'Grand Finale'],
    criteria: ['Rhythm & Beat (30%)', 'Choreography (25%)', 'Expressions & Abhinaya (25%)', 'Costume & Stage Presence (20%)'],
    desc: 'Classical Bharatanatyam, energetic Tamil folk (Karakattam, Oyilattam, Mayilattam), and modern styles.',
  },
  {
    title: 'Vocal Music & Singing',
    slug: 'singing',
    code: 'SINGING',
    icon: Music,
    minAge: 10,
    maxAge: 60,
    tag: 'Season 2026',
    rounds: ['Acapella Demo Audition', 'District Accompanied Round', 'District Final', 'Grand Finale'],
    criteria: ['Pitch & Shruthi (30%)', 'Voice Modulation (25%)', 'Pronunciation & Emotion (25%)', 'Rhythm & Thalam (20%)'],
    desc: 'Carnatic classical, timeless Tamil film melodies, and heartfelt traditional folk compositions.',
  },
  {
    title: 'Special Talents & Variety',
    slug: 'special-talents',
    code: 'SPECIAL',
    icon: Flame,
    minAge: 8,
    maxAge: 80,
    tag: 'Season 2026',
    rounds: ['Video Pre-selection', 'Live Safety Audition', 'District Showcase', 'Grand Finale'],
    criteria: ['Skill Mastery (35%)', 'Originality (25%)', 'Audience Impact (25%)', 'Safety & Execution (15%)'],
    desc: 'Martial arts (Silambam), classical instruments (Thavil, Nadaswaram, Veena), mimicry, and exceptional arts.',
  },
];

export default function CompetitionsPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-thezar-gold bg-thezar-charcoal px-3 py-1 rounded-full border border-thezar-gold/30">
            Official Categories
          </span>
          <h1 className="text-4xl font-extrabold text-thezar-navy">Talent Competitions</h1>
          <p className="text-sm text-gray-600">
            Explore the rules, rounds, judging rubrics, and age eligibility for all approved competition disciplines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.slug}
                className="p-5 sm:p-8 bg-white rounded-2xl sm:rounded-3xl shadow-card-elevated border border-gray-100 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-thezar-navy shadow-gold-glow">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-thezar-gold bg-thezar-navy px-3 py-1 rounded-full">
                      {cat.tag}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-thezar-navy">{cat.title}</h2>
                  <p className="text-sm text-gray-600 leading-relaxed">{cat.desc}</p>

                  <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-gray-100">
                    <div>
                      <span className="text-gray-400 block">Age Eligibility:</span>
                      <span className="font-semibold text-thezar-navy">{cat.minAge} to {cat.maxAge} Years</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block">Registration Fee:</span>
                      <span className="font-semibold text-thezar-success">₹0.00 (Free)</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold text-thezar-navy block">Rounds Progression:</span>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {cat.rounds.map((r, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-thezar-gold flex-shrink-0" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <Link
                    href={`/competitions/${cat.slug}`}
                    className="text-xs font-bold text-thezar-navy hover:text-thezar-gold flex items-center gap-1"
                  >
                    Detailed Rules & Criteria <ChevronRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/contestant/register"
                    className="px-4 py-2 rounded-lg text-xs font-bold gold-gradient text-thezar-navy shadow-sm hover:brightness-105"
                  >
                    Enter Competition
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </>
  );
}

