'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  User,
  LayoutDashboard,
  Ticket,
  FileText,
  LogOut,
  ArrowRight,
  Calendar,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { THEZAR_BRAND } from '@/lib/brand';
import { AnnouncementBar } from './AnnouncementBar';

interface SessionUser {
  userId: string;
  fullName: string;
  phone: string;
  email: string;
  role: string;
}

interface NavbarProps {
  announcementText?: string | null;
}

export function Navbar({ announcementText }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [eventsDropdownOpen, setEventsDropdownOpen] = useState(false);
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [user, setUser] = useState<SessionUser | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setMobileOpen(false);
    setEventsDropdownOpen(false);
    setAccountMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 12);

      if (currentY < 80 || mobileOpen || eventsDropdownOpen || accountMenuOpen) {
        setNavVisible(true);
      } else if (currentY < lastScrollY.current) {
        // Scrolling up toward the top -> show NavBar
        setNavVisible(true);
      } else if (currentY > lastScrollY.current && currentY > 140) {
        // Scrolling down -> hide NavBar
        setNavVisible(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen, eventsDropdownOpen, accountMenuOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/session')
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.authenticated) {
          setUser(data.user);
        } else if (active) {
          setUser(null);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setEventsDropdownOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setEventsDropdownOpen(false);
        setAccountMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/session', { method: 'DELETE' });
    setUser(null);
    setAccountMenuOpen(false);
    setMobileOpen(false);
    router.push('/');
    router.refresh();
  };

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
  ];

  const tailItems = [
    { label: 'Categories', href: '/categories' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ];

  const eventSubItems = [
    {
      label: 'Cake Thiruvila (Featured Event)',
      href: '/events/cake-thiruvila',
      icon: Sparkles,
      featured: true,
    },
    { label: 'All Events', href: '/events', icon: Calendar, featured: false },
    { label: 'Event Schedule', href: '/schedule', icon: Calendar, featured: false },
    { label: 'Rules and Guidelines', href: '/rules', icon: BookOpen, featured: false },
  ];

  const isEventsActive =
    pathname.startsWith('/events') || pathname === '/schedule' || pathname === '/rules';

  return (
    <>
      <div
        className={`fixed top-0 inset-x-0 z-50 w-full transition-transform duration-300 ease-out no-print ${
          navVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <AnnouncementBar text={announcementText} />

      <header
        className={`w-full bg-[#65000B] text-[#F8F5EF] border-b border-[#D4A33D]/30 transition-shadow duration-300 ${
          scrolled ? 'shadow-editorial-lg' : 'shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px] gap-4">
            {/* Left: Original THEZAR Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 shrink-0 group focus-visible:outline-[#D4A33D]"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#D4A33D]/70 bg-[#F8F5EF] shrink-0">
                <img
                  src={THEZAR_BRAND.logo}
                  alt={THEZAR_BRAND.logoAlt}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-serif text-lg sm:text-xl font-bold tracking-wider text-[#F8F5EF] group-hover:text-[#D4A33D] transition-colors">
                  THEZAR
                </span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#D4A33D]">
                  Events &amp; Experiences
                </span>
              </div>
            </Link>

            {/* Centre: Desktop Navigation */}
            <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                      active ? 'text-[#D4A33D]' : 'text-[#F8F5EF]/90 hover:text-[#D4A33D]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-3.5 bottom-0.5 h-[2px] bg-[#D4A33D]" />
                    )}
                  </Link>
                );
              })}

              {/* Events Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setEventsDropdownOpen((prev) => !prev)}
                  aria-expanded={eventsDropdownOpen}
                  aria-haspopup="true"
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    isEventsActive ? 'text-[#D4A33D]' : 'text-[#F8F5EF]/90 hover:text-[#D4A33D]'
                  }`}
                >
                  <span>Events</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      eventsDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                  {isEventsActive && (
                    <span className="absolute inset-x-3.5 bottom-0.5 h-[2px] bg-[#D4A33D]" />
                  )}
                </button>

                {eventsDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-72 rounded-lg bg-[#F8F5EF] text-[#292929] border border-[#D4A33D]/50 shadow-editorial-lg py-2 z-50">
                    {eventSubItems.map((sub) => {
                      const Icon = sub.icon;
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                            sub.featured
                              ? 'bg-[#65000B]/5 font-semibold text-[#65000B] hover:bg-[#65000B]/10 border-b border-[#D4A33D]/25 mb-1'
                              : 'hover:bg-[#65000B]/5 hover:text-[#65000B]'
                          }`}
                        >
                          <Icon className="w-4 h-4 text-[#D4A33D] shrink-0" />
                          <span>{sub.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {tailItems.map((item) => {
                const active =
                  item.href === '/categories'
                    ? pathname.startsWith('/categories')
                    : pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                      active ? 'text-[#D4A33D]' : 'text-[#F8F5EF]/90 hover:text-[#D4A33D]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-3.5 bottom-0.5 h-[2px] bg-[#D4A33D]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Login / Account & Register Now */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              {user ? (
                <div className="relative" ref={accountRef}>
                  <button
                    type="button"
                    onClick={() => setAccountMenuOpen((p) => !p)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#D4A33D]/50 text-sm font-medium text-[#F8F5EF] hover:border-[#D4A33D] hover:text-[#D4A33D] transition-colors cursor-pointer"
                  >
                    <User className="w-4 h-4 text-[#D4A33D]" />
                    <span className="max-w-[120px] truncate">{user.fullName}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>

                  {accountMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-lg bg-[#F8F5EF] text-[#292929] border border-[#D4A33D]/50 shadow-editorial-lg py-1.5 z-50">
                      <Link
                        href={user.role === 'PARTICIPANT' ? '/dashboard' : '/admin/dashboard'}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-[#65000B]/5 hover:text-[#65000B]"
                      >
                        <LayoutDashboard className="w-4 h-4 text-[#D4A33D]" />
                        <span>My Dashboard</span>
                      </Link>
                      {user.role === 'PARTICIPANT' && (
                        <>
                          <Link
                            href="/dashboard/registration"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-[#65000B]/5 hover:text-[#65000B]"
                          >
                            <FileText className="w-4 h-4 text-[#D4A33D]" />
                            <span>My Registration</span>
                          </Link>
                          <Link
                            href="/dashboard/pass"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-[#65000B]/5 hover:text-[#65000B]"
                          >
                            <Ticket className="w-4 h-4 text-[#D4A33D]" />
                            <span>My Event Pass</span>
                          </Link>
                          <Link
                            href="/dashboard/profile"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-[#65000B]/5 hover:text-[#65000B]"
                          >
                            <User className="w-4 h-4 text-[#D4A33D]" />
                            <span>My Profile</span>
                          </Link>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#B50918] hover:bg-[#B50918]/5 border-t border-[#D4A33D]/20 mt-1 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-[#F8F5EF] hover:text-[#D4A33D] transition-colors"
                >
                  Login
                </Link>
              )}

              <Link
                href="/contestant/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold border border-[#D4A33D]/40 transition-colors shadow-sm"
              >
                <span>Register Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                href="/contestant/register"
                className="px-3.5 py-2 rounded-md bg-[#B50918] text-[#F8F5EF] text-xs font-semibold border border-[#D4A33D]/40"
              >
                Register
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="p-2.5 rounded-md text-[#F8F5EF] hover:bg-[#7D0C18] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Off-Canvas Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#65000B] text-[#F8F5EF] shadow-2xl flex flex-col border-l border-[#D4A33D]/40">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4A33D]/25">
              <div className="flex items-center gap-2.5">
                <img
                  src={THEZAR_BRAND.logo}
                  alt={THEZAR_BRAND.logoAlt}
                  width={36}
                  height={36}
                  className="w-9 h-9 rounded-full object-cover border border-[#D4A33D]/70"
                />
                <span className="font-serif text-lg font-bold tracking-wider">THEZAR</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-md text-[#F8F5EF] hover:bg-[#7D0C18] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
              <Link
                href="/"
                className="block px-3.5 py-3 rounded-md text-sm font-medium hover:bg-[#7D0C18] min-h-[44px]"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block px-3.5 py-3 rounded-md text-sm font-medium hover:bg-[#7D0C18] min-h-[44px]"
              >
                About Us
              </Link>

              {/* Expandable Events Menu */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileEventsOpen((p) => !p)}
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-md text-sm font-medium hover:bg-[#7D0C18] min-h-[44px] cursor-pointer"
                >
                  <span>Events</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#D4A33D] transition-transform ${
                      mobileEventsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileEventsOpen && (
                  <div className="pl-4 space-y-1 mt-1 border-l border-[#D4A33D]/30 ml-3">
                    {eventSubItems.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-3 py-2.5 rounded-md text-sm text-[#F8F5EF]/90 hover:text-[#D4A33D]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/categories"
                className="block px-3.5 py-3 rounded-md text-sm font-medium hover:bg-[#7D0C18] min-h-[44px]"
              >
                Categories
              </Link>
              <Link
                href="/gallery"
                className="block px-3.5 py-3 rounded-md text-sm font-medium hover:bg-[#7D0C18] min-h-[44px]"
              >
                Gallery
              </Link>
              <Link
                href="/faq"
                className="block px-3.5 py-3 rounded-md text-sm font-medium hover:bg-[#7D0C18] min-h-[44px]"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                className="block px-3.5 py-3 rounded-md text-sm font-medium hover:bg-[#7D0C18] min-h-[44px]"
              >
                Contact
              </Link>
            </div>

            <div className="p-4 border-t border-[#D4A33D]/25 space-y-2.5 bg-[#470007]">
              {user ? (
                <>
                  <Link
                    href={user.role === 'PARTICIPANT' ? '/dashboard' : '/admin/dashboard'}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-md border border-[#D4A33D]/50 text-sm font-semibold min-h-[44px]"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#D4A33D]" />
                    <span>My Account ({user.fullName})</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full py-2.5 text-xs text-[#F8F5EF]/80 hover:text-[#D4A33D] cursor-pointer"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="w-full flex items-center justify-center py-3 rounded-md border border-[#D4A33D]/50 text-sm font-semibold min-h-[44px]"
                >
                  Login / My Account
                </Link>
              )}

              <Link
                href="/contestant/register"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold min-h-[44px]"
              >
                <span>Register Now • ₹100</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
      </div>
      {/* Fixed header spacer so top content is never hidden */}
      <div className="h-[108px] sm:h-[98px] lg:h-[108px] no-print" aria-hidden="true" />
    </>
  );
}
