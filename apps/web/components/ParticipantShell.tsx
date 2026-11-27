'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  User,
  Ticket,
  CreditCard,
  Bell,
  HelpCircle,
  BookOpen,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { THEZAR_BRAND } from '@/lib/brand';

interface ParticipantShellProps {
  children: React.ReactNode;
  userName?: string;
}

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/registration', label: 'My Registration', icon: FileText },
  { href: '/dashboard/pass', label: 'My Event Pass', icon: Ticket },
  { href: '/dashboard/payments', label: 'Payment History', icon: CreditCard },
  { href: '/dashboard/profile', label: 'My Profile', icon: User },
  { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
  { href: '/rules', label: 'Event Guidelines', icon: BookOpen },
  { href: '/dashboard/support', label: 'Support', icon: HelpCircle },
];

export function ParticipantShell({ children, userName }: ParticipantShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await fetch('/api/auth/session', { method: 'DELETE' });
    router.push('/');
    router.refresh();
  };

  return (
    <div className="min-h-screen flex bg-[#F8F5EF] text-[#292929]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-[#65000B] text-[#F8F5EF] border-r border-[#D4A33D]/40 shrink-0 no-print">
        <div className="p-5 border-b border-[#D4A33D]/25">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src={THEZAR_BRAND.logo}
              alt={THEZAR_BRAND.logoAlt}
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover border border-[#D4A33D]"
            />
            <div>
              <span className="font-serif text-lg font-bold tracking-wider block leading-tight">
                THEZAR
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4A33D] block">
                Participant Portal
              </span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#B50918] text-[#F8F5EF] border border-[#D4A33D]/40'
                    : 'text-[#F8F5EF]/85 hover:bg-[#7D0C18] hover:text-[#D4A33D]'
                }`}
              >
                <Icon className="w-4 h-4 text-[#D4A33D] shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#D4A33D]/25 space-y-2">
          {userName && (
            <p className="text-xs text-[#F8F5EF]/75 px-2 truncate">Signed in as {userName}</p>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-md text-sm font-medium text-[#F8F5EF]/90 hover:bg-[#470007] cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-[#D4A33D]" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile/Tablet Header */}
        <header className="lg:hidden sticky top-0 z-40 bg-[#65000B] text-[#F8F5EF] border-b border-[#D4A33D]/40 px-4 py-3 flex items-center justify-between no-print">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src={THEZAR_BRAND.logo}
              alt={THEZAR_BRAND.logoAlt}
              width={32}
              height={32}
              className="w-8 h-8 rounded-full object-cover border border-[#D4A33D]"
            />
            <span className="font-serif text-base font-bold">THEZAR Portal</span>
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open participant navigation"
            className="p-2 rounded-md hover:bg-[#7D0C18] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden no-print">
            <div className="fixed inset-0 bg-black/60" onClick={() => setDrawerOpen(false)} />
            <div className="fixed inset-y-0 left-0 w-72 bg-[#65000B] text-[#F8F5EF] p-5 flex flex-col justify-between shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#D4A33D]/25 pb-3">
                  <span className="font-serif text-lg font-bold">Participant Menu</span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close menu"
                    className="p-2 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm ${
                          active ? 'bg-[#B50918] font-semibold' : 'hover:bg-[#7D0C18]'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-[#D4A33D]" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2.5 text-sm text-[#D4A33D] cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}

        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
