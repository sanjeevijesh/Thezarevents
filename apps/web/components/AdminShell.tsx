'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Calendar,
  Layers,
  QrCode,
  CheckSquare,
  Bell,
  Image as ImageIcon,
  Mail,
  FileSpreadsheet,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { THEZAR_BRAND } from '@/lib/brand';

const ADMIN_NAV = [
  { href: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/participants', label: 'Participants', icon: Users },
  { href: '/admin/payments', label: 'Payments', icon: CreditCard },
  { href: '/admin/events', label: 'Events', icon: Calendar },
  { href: '/admin/categories', label: 'Categories', icon: Layers },
  { href: '/admin/scanner', label: 'QR Scanner', icon: QrCode },
  { href: '/admin/attendance', label: 'Attendance', icon: CheckSquare },
  { href: '/admin/announcements', label: 'Announcements', icon: Bell },
  { href: '/admin/gallery', label: 'Gallery', icon: ImageIcon },
  { href: '/admin/enquiries', label: 'Enquiries', icon: Mail },
  { href: '/admin/reports', label: 'Reports & Exports', icon: FileSpreadsheet },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await fetch('/api/auth/session', { method: 'DELETE' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen flex bg-[#F8F5EF] text-[#292929]">
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-[#65000B] text-[#F8F5EF] border-r border-[#D4A33D]/40 shrink-0">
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
                Admin Operations
              </span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {ADMIN_NAV.map((item) => {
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

        <div className="p-4 border-t border-[#D4A33D]/25">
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

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-40 bg-[#65000B] text-[#F8F5EF] border-b border-[#D4A33D]/40 px-4 py-3 flex items-center justify-between">
          <span className="font-serif text-base font-bold">THEZAR Admin</span>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open admin navigation"
            className="p-2 rounded-md hover:bg-[#7D0C18] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="fixed inset-0 bg-black/60" onClick={() => setDrawerOpen(false)} />
            <div className="fixed inset-y-0 left-0 w-72 bg-[#65000B] text-[#F8F5EF] p-5 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#D4A33D]/25 pb-3">
                  <span className="font-serif text-lg font-bold">Admin Menu</span>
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
                  {ADMIN_NAV.map((item) => {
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

        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
