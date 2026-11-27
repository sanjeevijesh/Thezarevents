'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, AlertCircle, ArrowRight } from 'lucide-react';
import { THEZAR_BRAND } from '@/lib/brand';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [accessKey, setAccessKey] = useState('');
  const [role, setRole] = useState('SUPER_ADMIN');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, accessKey, role }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Authentication failed.');
      } else {
        router.push('/admin/dashboard');
        router.refresh();
      }
    } catch {
      setError('Network error during admin login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-xl border border-[#D4A33D]/50 shadow-editorial-lg overflow-hidden">
        <div className="bg-[#65000B] text-[#F8F5EF] px-6 py-6 text-center space-y-2 border-b border-[#D4A33D]/40">
          <img
            src={THEZAR_BRAND.logo}
            alt={THEZAR_BRAND.logoAlt}
            width={44}
            height={44}
            className="w-11 h-11 rounded-full object-cover border border-[#D4A33D] mx-auto"
          />
          <h1 className="font-serif text-2xl font-bold">THEZAR Admin Portal</h1>
          <p className="text-xs text-[#F8F5EF]/80">
            Authorized Event &amp; Operations Personnel Only
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-900 text-xs sm:text-sm flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="admin-email" className="block text-xs font-semibold text-[#292929]">
              Official Admin Email *
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@thezarevents.com"
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-role" className="block text-xs font-semibold text-[#292929]">
              Operational Role
            </label>
            <select
              id="admin-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
            >
              <option value="SUPER_ADMIN">Super Admin</option>
              <option value="EVENT_MANAGER">Event Manager</option>
              <option value="FINANCE_MANAGER">Finance Manager</option>
              <option value="REGISTRATION_STAFF">Registration Staff</option>
              <option value="CHECKIN_STAFF">Check-in Staff</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-key" className="block text-xs font-semibold text-[#292929]">
              Admin Access Key *
            </label>
            <input
              id="admin-key"
              type="password"
              required
              value={accessKey}
              onChange={(e) => setAccessKey(e.target.value)}
              placeholder="Configured via ADMIN_ACCESS_KEY"
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-md bg-[#65000B] hover:bg-[#470007] text-[#F8F5EF] text-sm font-semibold min-h-[44px] cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#D4A33D]" />
            <span>{loading ? 'Signing In...' : 'Sign In to Admin Portal'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="text-center pt-2">
            <Link href="/" className="text-xs text-[#65000B] hover:underline">
              Back to Public Website
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
