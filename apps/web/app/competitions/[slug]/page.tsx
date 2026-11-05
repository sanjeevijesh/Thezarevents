import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Utensils, Music, Activity, Flame, CheckCircle, AlertCircle, ChevronRight, Sparkles } from 'lucide-react';

const categoryData: Record<string, any> = {
  cooking: {
    title: 'Culinary Arts & Cooking Competition',
    slug: 'cooking',
    icon: Utensils,
    pilotDistrict: 'Tirunelveli',
    minAge: 14,
    maxAge: 75,
    overview:
      'Thezar Culinary Arts celebrates the authentic recipes, traditional spice blends, and modern gastronomic innovations of Tamil Nadu.',
    rounds: [
      {
        num: 'Round 1',
        name: 'Preliminary Audition',
        desc: 'Contestants prepare their signature regional dish within a 15-minute plating window. 2 Expert judges score taste, texture, and hygiene.',
      },
      {
        num: 'Round 2',
        name: 'District Semi-Final (Mystery Box)',
        desc: 'Top 30 qualifiers receive a curated box of traditional ingredients and must conceive a balanced recipe on the spot.',
      },
      {
        num: 'Round 3',
        name: 'District Final',
        desc: 'Top 10 culinary masters compete in a live 3-course feast demonstration before master chefs.',
      },
      {
        num: 'Round 4',
        name: 'State Grand Finale (Chennai)',
        desc: '38 District Champions battle in Chennai for the State Trophy and Grand House Prize.',
      },
    ],
    criteria: [
      { name: 'Taste & Flavor Harmony', max: 30, desc: 'Balance of salt, spice, sourness, aroma, and authentic district flavor.' },
      { name: 'Presentation & Plating', max: 20, desc: 'Visual arrangement, color contrast, and cleanliness of presentation.' },
      { name: 'Creativity & Originality', max: 20, desc: 'Unique recipe adaptation, innovative technique, or regional twist.' },
      { name: 'Hygiene & Station Safety', max: 15, desc: 'Sanitary kitchen habits, glove usage, and neat workstation handling.' },
      { name: 'Time Management', max: 15, desc: 'Adherence to allotted cooking, prep, and clearing timetable.' },
    ],
    rules: [
      'Contestants must source fresh, unadulterated ingredients.',
      'All commercial pre-cooked sauces or bases are strictly prohibited.',
      'Allergy declarations must be completed during online registration.',
      'Judges submit scores independently; final score is the arithmetic mean.',
    ],
  },
  dancing: {
    title: 'Dance & Choreography Competition',
    slug: 'dancing',
    icon: Activity,
    minAge: 8,
    maxAge: 45,
    overview:
      'Celebrating Bharatanatyam, traditional Tamil folk arts, and contemporary expressions across solo, duo, and troupe performances.',
    rounds: [
      { num: 'Round 1', name: 'Digital Video Audition', desc: 'Screening of a 2-minute performance recording.' },
      { num: 'Round 2', name: 'District Stage Round', desc: 'Live stage audition before classical and folk gurus.' },
      { num: 'Round 3', name: 'District Final', desc: 'Themed choreography challenge.' },
      { num: 'Round 4', name: 'Grand Finale (Chennai)', desc: 'Top dancers from all 38 districts perform for the state title.' },
    ],
    criteria: [
      { name: 'Rhythm & Thalam', max: 30, desc: 'Sync with beats, timing accuracy, and footwork precision.' },
      { name: 'Choreography & Style', max: 25, desc: 'Originality of routine, posture, and spatial awareness.' },
      { name: 'Bhavam & Expressions', max: 25, desc: 'Facial expressions, emotional depth, and audience connection.' },
      { name: 'Costume & Stage Presence', max: 20, desc: 'Traditional attire authenticity, confidence, and charisma.' },
    ],
    rules: [
      'Music tracks must be uploaded in MP3 format 48 hours prior to the event.',
      'Props must be safe and pre-approved by the event manager.',
      'Troupe size is capped at 12 members.',
    ],
  },
  singing: {
    title: 'Vocal Music & Singing Competition',
    slug: 'singing',
    icon: Music,
    minAge: 10,
    maxAge: 60,
    overview:
      'Discovering pure melody, Carnatic heritage, and soulful folk voices from the heartlands of Tamil Nadu.',
    rounds: [
      { num: 'Round 1', name: 'Acapella Vocal Audition', desc: 'Raw vocal demo without background instruments.' },
      { num: 'Round 2', name: 'Accompanied District Round', desc: 'Singing with live Sruthi and percussion.' },
      { num: 'Round 3', name: 'District Final', desc: 'Challenging ragas and film melody round.' },
      { num: 'Round 4', name: 'Grand Finale (Chennai)', desc: 'Grand orchestra stage in Chennai.' },
    ],
    criteria: [
      { name: 'Sruthi & Pitch Accuracy', max: 30, desc: 'Tuning stability across octaves.' },
      { name: 'Voice Modulation & Range', max: 25, desc: 'Breath control, microtonal nuances, and dynamic range.' },
      { name: 'Pronunciation & Emotion', max: 25, desc: 'Clear Tamil diction and expressive delivery.' },
      { name: 'Rhythm & Thalam', max: 20, desc: 'Rhythmic stability and meter adherence.' },
    ],
    rules: [
      'Lyrics must be in Tamil.',
      'Contestants are permitted 1 accompaniment instrument or karaoke track in Round 2 onward.',
    ],
  },
  'special-talents': {
    title: 'Special Talents & Cultural Variety',
    slug: 'special-talents',
    icon: Flame,
    minAge: 8,
    maxAge: 80,
    overview:
      'Silambam martial artists, classical instrumentalists, mimicry artists, acrobats, and exceptional performers.',
    rounds: [
      { num: 'Round 1', name: 'Safety & Act Verification', desc: 'Preliminary inspection of performance equipment and act.' },
      { num: 'Round 2', name: 'District Live Audition', desc: 'Audience and jury live showcase.' },
      { num: 'Round 3', name: 'District Final', desc: 'High-intensity finale act.' },
      { num: 'Round 4', name: 'Grand Finale (Chennai)', desc: 'Broadcast performance in Chennai.' },
    ],
    criteria: [
      { name: 'Technical Mastery', max: 35, desc: 'Skill difficulty, agility, and accuracy.' },
      { name: 'Originality & Uniqueness', max: 25, desc: 'Novelty of the art form.' },
      { name: 'Audience Engagement', max: 25, desc: 'Entertainment factor and stage presence.' },
      { name: 'Safety & Discipline', max: 15, desc: 'Safe equipment control and composure.' },
    ],
    rules: [
      'Martial acts must pass safety inspection prior to entering the arena.',
    ],
  },
};

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryData[slug];

  if (!category) {
    notFound();
  }

  const Icon = category.icon;

  return (
    <>
      <Navbar />

      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
        {/* Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-thezar-navy text-white shadow-card-elevated space-y-6 relative overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center text-thezar-navy shadow-gold-glow">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-thezar-gold">Category Specification</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold">{category.title}</h1>
            </div>
          </div>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            {category.overview}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs border-t border-gray-800">
            <div>
              <span className="text-gray-400 block">Eligibility:</span>
              <span className="font-semibold text-thezar-gold">{category.minAge} to {category.maxAge} Years</span>
            </div>
            <div>
              <span className="text-gray-400 block">Registration Fee:</span>
              <span className="font-semibold text-thezar-success">Free (₹0.00)</span>
            </div>
            {category.pilotDistrict && (
              <div>
                <span className="text-gray-400 block">Current Pilot:</span>
                <span className="font-semibold text-white">{category.pilotDistrict} District</span>
              </div>
            )}
            <div className="ml-auto">
              <Link
                href="/contestant/register"
                className="px-6 py-2.5 rounded-lg text-xs font-bold gold-gradient text-thezar-navy shadow-gold-glow inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" /> Register Now
              </Link>
            </div>
          </div>
        </div>

        {/* Rounds Progression */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-thezar-navy">Competition Rounds</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category.rounds.map((round: any, idx: number) => (
              <div key={idx} className="p-6 bg-white rounded-xl shadow-card-elevated border border-gray-100 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-thezar-gold bg-thezar-charcoal px-2.5 py-0.5 rounded">
                    {round.num}
                  </span>
                </div>
                <h3 className="font-bold text-thezar-navy text-lg">{round.name}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{round.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scoring Criteria */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-thezar-navy">Official Scoring Criteria (Total: 100 Points)</h2>
          <div className="p-6 bg-white rounded-xl shadow-card-elevated border border-gray-100 divide-y divide-gray-100">
            {category.criteria.map((c: any, idx: number) => (
              <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="font-bold text-thezar-navy text-sm">{c.name}</h4>
                  <p className="text-xs text-gray-500">{c.desc}</p>
                </div>
                <span className="text-sm font-extrabold text-thezar-navy bg-amber-50 px-3 py-1 rounded-md text-thezar-gold border border-thezar-gold/30">
                  {c.max} Pts
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Rules */}
        <div className="p-6 rounded-2xl bg-thezar-cream border border-gray-200 space-y-4">
          <h3 className="text-lg font-bold text-thezar-navy flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-thezar-gold" />
            Mandatory Rules
          </h3>
          <ul className="text-xs text-gray-700 space-y-2">
            {category.rules.map((rule: string, i: number) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-thezar-gold flex-shrink-0 mt-0.5" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <Footer />
    </>
  );
}

