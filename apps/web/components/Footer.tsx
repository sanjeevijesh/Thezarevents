import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Linkedin, MessageCircle } from 'lucide-react';
import { THEZAR_BRAND } from '@/lib/brand';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#65000B] text-[#F8F5EF] border-t-2 border-[#D4A33D]/50 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#D4A33D]/25">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-[#D4A33D] bg-[#F8F5EF] shrink-0">
                <img
                  src={THEZAR_BRAND.logo}
                  alt={THEZAR_BRAND.logoAlt}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider text-[#F8F5EF] block leading-tight">
                  {THEZAR_BRAND.name}
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4A33D] block">
                  {THEZAR_BRAND.tagline}
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#F8F5EF]/80 leading-relaxed max-w-sm">
              {THEZAR_BRAND.description}
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={THEZAR_BRAND.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="THEZAR on Instagram"
                className="w-10 h-10 rounded-full border border-[#D4A33D]/40 flex items-center justify-center text-[#F8F5EF] hover:border-[#D4A33D] hover:text-[#D4A33D] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={THEZAR_BRAND.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="THEZAR on Facebook"
                className="w-10 h-10 rounded-full border border-[#D4A33D]/40 flex items-center justify-center text-[#F8F5EF] hover:border-[#D4A33D] hover:text-[#D4A33D] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={THEZAR_BRAND.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="THEZAR on YouTube"
                className="w-10 h-10 rounded-full border border-[#D4A33D]/40 flex items-center justify-center text-[#F8F5EF] hover:border-[#D4A33D] hover:text-[#D4A33D] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={THEZAR_BRAND.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="THEZAR on LinkedIn"
                className="w-10 h-10 rounded-full border border-[#D4A33D]/40 flex items-center justify-center text-[#F8F5EF] hover:border-[#D4A33D] hover:text-[#D4A33D] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={THEZAR_BRAND.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label="THEZAR WhatsApp Support"
                className="w-10 h-10 rounded-full border border-[#D4A33D]/40 flex items-center justify-center text-[#F8F5EF] hover:border-[#D4A33D] hover:text-[#D4A33D] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#D4A33D]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F5EF]/85">
              <li>
                <Link href="/" className="hover:text-[#D4A33D] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D4A33D] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#D4A33D] transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-[#D4A33D] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#D4A33D] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4A33D] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Participant Support */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#D4A33D]">
              Participant Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F5EF]/85">
              <li>
                <Link href="/contestant/register" className="hover:text-[#D4A33D] transition-colors">
                  Register Now
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#D4A33D] transition-colors">
                  Participant Login
                </Link>
              </li>
              <li>
                <Link href="/rules" className="hover:text-[#D4A33D] transition-colors">
                  Event Guidelines
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#D4A33D] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#D4A33D] transition-colors">
                  My Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#D4A33D]">
              Official Contact
            </h3>
            <div className="space-y-3 text-sm text-[#F8F5EF]/85">
              <a
                href={THEZAR_BRAND.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#D4A33D] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4A33D] shrink-0" />
                <span>{THEZAR_BRAND.contact.phoneDisplay}</span>
              </a>
              <a
                href={THEZAR_BRAND.contact.emailHref}
                className="flex items-center gap-2.5 hover:text-[#D4A33D] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#D4A33D] shrink-0" />
                <span>{THEZAR_BRAND.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4A33D] shrink-0 mt-0.5" />
                <span>
                  {THEZAR_BRAND.contact.officeLabel}
                  <br />
                  {THEZAR_BRAND.contact.address}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Partner Credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F8F5EF]/75">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#D4A33D] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-[#D4A33D]/50">•</span>
            <Link href="/terms-and-conditions" className="hover:text-[#D4A33D] transition-colors">
              Terms and Conditions
            </Link>
            <span className="text-[#D4A33D]/50">•</span>
            <Link href="/refund-policy" className="hover:text-[#D4A33D] transition-colors">
              Refund Policy
            </Link>
          </div>

          <div className="text-center md:text-right space-y-1">
            <p>© {currentYear} THEZAR. All rights reserved.</p>
            <p className="text-[#D4A33D] font-medium">{THEZAR_BRAND.techPartner}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
