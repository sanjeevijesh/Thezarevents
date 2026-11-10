'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, User, Shield, Gavel, LayoutDashboard } from 'lucide-react';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Events', href: '/events' },
    { name: 'Districts', href: '/districts' },
    { name: 'About TheZar', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 text-gray-900 shadow-sm transition-all w-full max-w-full">
      <div className="w-full max-w-full px-3 sm:px-5 md:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-2 md:gap-3">
          {/* Brand Logo & Name (Always full, never truncated) */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group py-1 flex-shrink-0 shrink-0 min-w-max">
            <div
              className="relative w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full overflow-hidden p-0.5 bg-gradient-to-tr from-thezar-gold-dark via-thezar-gold to-thezar-gold-light shadow-sm flex-shrink-0 shrink-0 group-hover:scale-105 transition-transform duration-300"
              style={{ width: '36px', height: '36px', maxWidth: '40px', maxHeight: '40px' }}
            >
              <img
                src="/logo.png"
                alt="Thezar Events Official Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover rounded-full"
                style={{ width: '100%', height: '100%', maxWidth: '100%', maxHeight: '100%', display: 'block' }}
              />
            </div>
            <div className="flex items-center gap-1.5 font-heading whitespace-nowrap flex-shrink-0 shrink-0 min-w-max">
              <span className="text-sm sm:text-base md:text-lg font-black tracking-wider text-gray-950 uppercase whitespace-nowrap select-none">
                THEZAR
              </span>
              <span className="text-sm sm:text-base md:text-lg font-black tracking-wider text-[#991B1B] whitespace-nowrap flex-shrink-0 shrink-0 select-none">
                2026
              </span>
            </div>
          </Link>

          {/* Desktop & Tablet Nav Links */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1.5 xl:gap-2 text-xs font-semibold">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-2 lg:px-3.5 py-1.5 rounded-full transition-all text-xs font-semibold whitespace-nowrap ${
                    isActive
                      ? 'bg-red-50 text-[#991B1B] font-bold shadow-xs'
                      : 'text-gray-600 hover:text-[#991B1B] hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button: REGISTER NOW → */}
          <div className="hidden md:flex items-center gap-1.5 lg:gap-3 flex-shrink-0">
            <Link
              href="/contestant/login"
              className="px-2 lg:px-3 py-1.5 text-xs font-bold text-gray-600 hover:text-[#991B1B] transition-colors whitespace-nowrap"
            >
              Sign In
            </Link>
            <Link
              href="/contestant/register"
              className="px-3 lg:px-6 py-1.5 lg:py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#991B1B] hover:bg-[#B91C1C] text-white shadow-md hover:shadow-red-900/20 transition-all flex items-center gap-1.5 whitespace-nowrap flex-shrink-0"
            >
              <span>REGISTER NOW</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile ONLY Hamburger Button */}
          <div className="md:hidden flex items-center gap-1.5 flex-shrink-0">
            <Link
              href="/contestant/register"
              className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-[#991B1B] text-white shadow-sm whitespace-nowrap"
            >
              Register
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-gray-700 hover:text-black hover:bg-gray-100 transition-all min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top-4 duration-200 shadow-xl max-h-[85vh] overflow-y-auto">
          {/* Main Navigation Links */}
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 block px-2 pb-1">
              Navigation
            </span>
            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-red-50 text-[#991B1B] font-bold'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quick Access Portals */}
          <div className="pt-2 border-t border-gray-100 space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#991B1B] block px-2">
              Role Portals
            </span>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/contestant/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 bg-gray-50 rounded-xl border border-gray-200 hover:border-[#991B1B] text-center space-y-1 group transition-all"
              >
                <User className="w-3.5 h-3.5 text-[#991B1B] mx-auto group-hover:scale-110 transition-transform" />
                <span className="block text-[11px] font-bold text-gray-800">Contestant</span>
              </Link>
              <Link
                href="/judge/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 bg-gray-50 rounded-xl border border-gray-200 hover:border-[#991B1B] text-center space-y-1 group transition-all"
              >
                <Gavel className="w-3.5 h-3.5 text-[#991B1B] mx-auto group-hover:scale-110 transition-transform" />
                <span className="block text-[11px] font-bold text-gray-800">Jury Portal</span>
              </Link>
              <Link
                href="/operations/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 bg-gray-50 rounded-xl border border-gray-200 hover:border-[#991B1B] text-center space-y-1 group transition-all"
              >
                <Shield className="w-3.5 h-3.5 text-[#991B1B] mx-auto group-hover:scale-110 transition-transform" />
                <span className="block text-[11px] font-bold text-gray-800">Operations</span>
              </Link>
              <Link
                href="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 bg-gray-50 rounded-xl border border-gray-200 hover:border-[#991B1B] text-center space-y-1 group transition-all"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#991B1B] mx-auto group-hover:scale-110 transition-transform" />
                <span className="block text-[11px] font-bold text-gray-800">Admin</span>
              </Link>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/contestant/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#991B1B] text-white shadow-md flex items-center justify-center gap-1.5"
            >
              <span>REGISTER NOW</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contestant/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 rounded-full text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200"
            >
              Sign In to Contestant Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
