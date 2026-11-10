'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUp,
  ShieldCheck,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  Award,
  Crown,
  Trophy,
  Flame,
  Music,
  Users,
} from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4500);
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#FAF8F5] text-gray-800 border-t-2 border-amber-400/40 pt-16 sm:pt-20 pb-12 overflow-hidden w-full max-w-full font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Delicate Gold Gradient Hairline Top Border */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent" />

      {/* Subtle Warm Atmospheric Glows (Far Off Corners, Fully Contained) */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-amber-200/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-100/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-full px-3.5 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 z-10 overflow-hidden">
        
        {/* =================================================================== */}
        {/* LUXURY ROYAL CREST & STATS HEADER STRIP */}
        {/* =================================================================== */}
        <div className="pb-12 sm:pb-14 border-b border-amber-200/60">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-gradient-to-r from-white/95 via-[#FFFDF9] to-white/95 rounded-2xl p-5 sm:p-6 border border-amber-300/40 shadow-sm backdrop-blur-xs">
            
            {/* Left: Royal Seal & Title */}
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-700 p-0.5 shadow-md flex-shrink-0">
                <div className="w-full h-full rounded-full bg-thezar-charcoal flex items-center justify-center border border-amber-300/60">
                  <Crown className="w-7 h-7 text-amber-400 animate-pulse" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#B45309] font-serif">
                    TAMIL NADU CULINARY LEAGUE 2026
                  </span>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-600" />
                  <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest hidden sm:inline">
                    பாரம்பரிய சமையல் பெருவிழா
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-black tracking-tight text-thezar-charcoal mt-0.5">
                  THEZAR <span className="text-[#991B1B]">ROYAL CULINARY</span> ARENA
                </h3>
              </div>
            </div>

            {/* Right: 4 Prestigious Culinary Discipline Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full lg:w-auto">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/80 border border-amber-200/70 shadow-2xs">
                <Flame className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span className="text-[11px] font-bold text-gray-800">Clay Pot Heritage</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/80 border border-amber-200/70 shadow-2xs">
                <Sparkles className="w-4 h-4 text-[#991B1B] flex-shrink-0" />
                <span className="text-[11px] font-bold text-gray-800">Regional Spices</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/80 border border-amber-200/70 shadow-2xs">
                <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className="text-[11px] font-bold text-gray-800">Feast &amp; Biryani</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-50 to-yellow-100/70 border border-amber-300 shadow-2xs">
                <Trophy className="w-4 h-4 text-amber-700 flex-shrink-0" />
                <span className="text-[11px] font-extrabold text-[#78350F]">Villa &amp; Golden Ladle</span>
              </div>
            </div>

          </div>
        </div>

        {/* =================================================================== */}
        {/* 4 MAIN FOOTER COLUMNS */}
        {/* =================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-12 sm:py-16 border-b border-amber-200/60">
          
          {/* Column 1: Brand & Social Media (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div
                className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden p-0.5 bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 shadow-md flex-shrink-0 group-hover:scale-105 transition-transform"
                style={{ width: '48px', height: '48px', maxWidth: '56px', maxHeight: '56px' }}
              >
                <img
                  src="/logo.png"
                  alt="Thezar Events Official Logo"
                  className="w-full h-full object-cover rounded-full bg-white"
                  width={56}
                  height={56}
                  style={{ width: '100%', height: '100%', maxWidth: '100%', maxHeight: '100%', display: 'block' }}
                />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-serif font-black tracking-wider text-[#991B1B] block leading-tight">
                  THEZAR
                </span>
                <span className="text-[10px] tracking-[0.26em] text-[#B45309] uppercase font-bold font-serif block">
                  STATE CULINARY CHAMPIONSHIP 2026
                </span>
              </div>
            </Link>

            <p className="text-xs text-gray-600 leading-relaxed max-w-sm font-sans">
              Tamil Nadu&apos;s premier multi-district culinary championship celebrating generational recipes,
              authentic spices, and master home cooks advancing across all 38 districts to the Grand Finale in Chennai.
            </p>

            <div className="space-y-2.5 pt-3">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#991B1B] font-serif">
                  CONNECT WITH THE STAGE
                </span>
                <div className="w-12 h-[2px] bg-gradient-to-r from-[#D97706] to-transparent" />
              </div>

              {/* Social Media Rounded Buttons with Gold Borders & Rich Hover */}
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-amber-200 shadow-xs flex items-center justify-center text-gray-700 hover:text-white hover:bg-gradient-to-tr hover:from-amber-600 hover:to-rose-600 hover:border-transparent hover:-translate-y-0.5 hover:shadow-md transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-amber-200 shadow-xs flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#1877F2] hover:border-transparent hover:-translate-y-0.5 hover:shadow-md transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-amber-200 shadow-xs flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#FF0000] hover:border-transparent hover:-translate-y-0.5 hover:shadow-md transition-all"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-amber-200 shadow-xs flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#0A66C2] hover:border-transparent hover:-translate-y-0.5 hover:shadow-md transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919944704699"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-amber-200 shadow-xs flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#25D366] hover:border-transparent hover:-translate-y-0.5 hover:shadow-md transition-all"
                  aria-label="WhatsApp Helpline"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <span className="text-xs font-serif font-black uppercase tracking-wider text-[#991B1B] block">
                ROYAL CIRCUIT
              </span>
              <div className="w-8 h-[2px] bg-[#D97706] mt-1.5" />
            </div>

            <ul className="space-y-2.5 text-xs text-gray-600">
              <li>
                <Link href="/" className="hover:text-[#991B1B] hover:translate-x-1.5 transition-all inline-flex items-center gap-2 py-0.5 group">
                  <span className="text-[#D97706] font-bold text-sm group-hover:text-[#991B1B]">›</span>
                  <span className="group-hover:font-medium">Home Arena</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#991B1B] hover:translate-x-1.5 transition-all inline-flex items-center gap-2 py-0.5 group">
                  <span className="text-[#D97706] font-bold text-sm group-hover:text-[#991B1B]">›</span>
                  <span className="group-hover:font-medium">About TheZar</span>
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#991B1B] hover:translate-x-1.5 transition-all inline-flex items-center gap-2 py-0.5 group">
                  <span className="text-[#D97706] font-bold text-sm group-hover:text-[#991B1B]">›</span>
                  <span className="group-hover:font-medium">Events &amp; Schedule</span>
                </Link>
              </li>
              <li>
                <Link href="/districts" className="hover:text-[#991B1B] hover:translate-x-1.5 transition-all inline-flex items-center gap-2 py-0.5 group">
                  <span className="text-[#D97706] font-bold text-sm group-hover:text-[#991B1B]">›</span>
                  <span className="group-hover:font-medium">38 Districts Gallery</span>
                </Link>
              </li>
              <li>
                <Link href="/contestant/register" className="hover:text-[#991B1B] hover:translate-x-1.5 transition-all inline-flex items-center gap-2 py-0.5 group">
                  <span className="text-[#D97706] font-bold text-sm group-hover:text-[#991B1B]">›</span>
                  <span className="group-hover:font-medium">Contestant Registration</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#991B1B] hover:translate-x-1.5 transition-all inline-flex items-center gap-2 py-0.5 group">
                  <span className="text-[#D97706] font-bold text-sm group-hover:text-[#991B1B]">›</span>
                  <span className="group-hover:font-medium">Central Contact &amp; FAQ</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Central Secretariat (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <div>
              <span className="text-xs font-serif font-black uppercase tracking-wider text-[#991B1B] block">
                CENTRAL SECRETARIAT
              </span>
              <div className="w-8 h-[2px] bg-[#D97706] mt-1.5" />
            </div>

            <div className="space-y-3 text-xs text-gray-600 pt-1">
              <a
                href="mailto:thezarevents@gmail.com"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-amber-200/60 shadow-2xs hover:border-[#991B1B] hover:shadow-xs transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 shadow-2xs flex items-center justify-center flex-shrink-0 text-[#991B1B] group-hover:bg-[#991B1B] group-hover:text-white transition-all">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Email Secretariat</span>
                  <span className="font-semibold text-xs text-gray-800 break-all group-hover:text-[#991B1B]">thezarevents@gmail.com</span>
                </div>
              </a>

              <a
                href="tel:+919944704699"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-amber-200/60 shadow-2xs hover:border-[#991B1B] hover:shadow-xs transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 shadow-2xs flex items-center justify-center flex-shrink-0 text-[#991B1B] group-hover:bg-[#991B1B] group-hover:text-white transition-all">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">24/7 Contestant Desk</span>
                  <span className="font-bold text-xs text-[#991B1B] tracking-wider">+91 99447 04699</span>
                </div>
              </a>

              <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white border border-amber-200/60 shadow-2xs">
                <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 shadow-2xs flex items-center justify-center flex-shrink-0 text-[#991B1B] mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[#991B1B] font-bold block text-xs">Secretariat Office</span>
                  <span className="text-gray-600 text-xs leading-relaxed block">
                    Tirunelveli 627001, Tamil Nadu
                  </span>
                  <span className="text-[10px] text-amber-700 font-semibold block mt-0.5">
                    ● Pilot District Arena Headquarters
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Official Newsletter (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <div>
              <span className="text-xs font-serif font-black uppercase tracking-wider text-[#991B1B] block">
                VIP STAGE GAZETTE
              </span>
              <div className="w-8 h-[2px] bg-[#D97706] mt-1.5" />
            </div>

            <div className="bg-gradient-to-b from-white via-amber-50/30 to-white rounded-2xl p-4 border border-amber-200/80 shadow-xs space-y-3">
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Subscribe for priority auditorium seating passes, district fixtures, and exclusive jury releases.
              </p>

              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative flex items-center rounded-full bg-white border border-amber-300 shadow-2xs focus-within:border-[#991B1B] focus-within:ring-2 focus-within:ring-amber-200/60 transition-all p-1">
                  <Mail className="w-4 h-4 text-amber-600 ml-3 flex-shrink-0" />
                  <input
                    type="email"
                    placeholder="Enter your email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs text-gray-800 placeholder-gray-400 bg-transparent focus:outline-none"
                    required
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to VIP Gazette"
                    className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#991B1B] to-[#DC2626] hover:from-[#B91C1C] hover:to-[#EF4444] text-white flex items-center justify-center flex-shrink-0 shadow-md hover:scale-105 active:scale-95 transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>

                {subscribed && (
                  <div className="text-[11px] font-semibold text-[#059669] flex items-center gap-1.5 pt-1 animate-in fade-in">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" /> VIP Stage Pass granted! Check inbox.
                  </div>
                )}
              </form>

              <div className="flex items-center gap-1.5 text-[10px] text-gray-500 pt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                <span>Zero spam. Strict privacy protected.</span>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* STATEWIDE 38 DISTRICTS MARQUEE TICKER (LUXURY CULINARY BANNER CARD) */}
        {/* =================================================================== */}
        <div className="my-8 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-50/90 via-white to-amber-50/90 border border-amber-200/80 shadow-2xs text-[11px] uppercase flex flex-col sm:flex-row items-center justify-between gap-3 overflow-hidden">
          <div className="flex items-center gap-2 flex-shrink-0 text-[#B45309] font-black">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span className="tracking-wider">38 மாவட்டங்களின் சமையல் கலை:</span>
          </div>
          <div className="truncate font-sans font-medium text-gray-700 tracking-wider text-xs hidden sm:block px-2">
            நெல்லை அல்வா &amp; சொதி • மதுரை கறி தோசை • செட்டிநாடு மசாலா • திண்டுக்கல் பிரியாணி • கொங்கு நாட்டு கோழி • தஞ்சை விருந்து
          </div>
          <div className="flex-shrink-0 font-serif font-black text-[#991B1B] text-xs tracking-wider">
            தமிழ்நாடு 2026
          </div>
        </div>

        {/* =================================================================== */}
        {/* BOTTOM METRICS & LEGAL BAR */}
        {/* =================================================================== */}
        <div className="pt-6 border-t border-gray-200/80 flex flex-col lg:flex-row items-center justify-between gap-5 text-xs text-gray-600">
          
          {/* Left: Trusted Events Badge */}
          <div className="flex items-center gap-3">
            <div className="px-3.5 py-1.5 rounded-full bg-white border border-amber-300 shadow-2xs text-[11px] font-extrabold text-[#991B1B] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#059669]" />
              <span>OFFICIAL CULINARY LEAGUE</span>
            </div>
            <span className="text-[11px] font-semibold text-gray-600 hidden md:inline">
              100% Transparent Digital Scoring
            </span>
          </div>

          {/* Center: Legal Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[11px] text-gray-500">
            <Link href="/privacy-policy" className="hover:text-[#991B1B] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-amber-400">◆</span>
            <Link href="/terms-and-conditions" className="hover:text-[#991B1B] transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-amber-400">◆</span>
            <Link href="/rules" className="hover:text-[#991B1B] transition-colors">
              Refund Policy
            </Link>
            <span className="text-amber-400">◆</span>
            <Link href="/about" className="hover:text-[#991B1B] transition-colors">
              Ethics &amp; Governance
            </Link>
          </div>

          {/* Right: Copyright & Back to Top */}
          <div className="flex items-center gap-4 text-center sm:text-right">
            <div>
              <p className="text-[11px] text-gray-500">
                © 2026 <strong className="text-gray-900 font-serif">THEZAR</strong>. All rights reserved.
              </p>
              <span className="text-[10px] text-amber-800 font-medium block">
                Powered by Kaira Technologies
              </span>
            </div>

            <button
              onClick={scrollToTop}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-white via-amber-50 to-white border border-amber-300 shadow-2xs text-[11px] font-bold text-gray-800 hover:text-[#991B1B] hover:border-[#991B1B] hover:shadow-md flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#991B1B]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
