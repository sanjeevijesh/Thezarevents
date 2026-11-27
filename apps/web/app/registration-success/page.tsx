'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Download, Ticket, LayoutDashboard, Home } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import type { EventRegistration, PaymentTransaction, ThezarEvent } from '@/lib/types';

export default function RegistrationSuccessPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [registration, setRegistration] = useState<EventRegistration | null>(null);
  const [payment, setPayment] = useState<PaymentTransaction | null>(null);
  const [event, setEvent] = useState<ThezarEvent | null>(null);

  useEffect(() => {
    Promise.all([fetch('/api/registrations'), fetch('/api/events')])
      .then(async ([regRes, evtRes]) => {
        if (regRes.status === 401) {
          router.push('/login?next=/registration-success');
          return;
        }
        const regData = await regRes.json();
        const evtData = await evtRes.json();

        const reg: EventRegistration | undefined = regData?.registrations?.[0];
        if (!reg || reg.status !== 'CONFIRMED' || reg.paymentStatus !== 'PAID') {
          router.push('/dashboard');
          return;
        }
        setRegistration(reg);
        const captured = (regData?.payments || []).find(
          (p: PaymentTransaction) => p.status === 'CAPTURED'
        );
        setPayment(captured || regData?.payments?.[0] || null);
        if (evtData?.featuredEvent) setEvent(evtData.featuredEvent);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleDownloadReceipt = () => {
    if (!registration) return;
    const lines = [
      'THEZAR EVENTS: OFFICIAL PAYMENT RECEIPT',
      '========================================',
      `Participant Name : ${registration.fullName}`,
      `Registration ID  : ${registration.registrationCode}`,
      `Event            : ${event?.name || 'Cake Thiruvila'}`,
      `Category         : ${registration.categoryName || 'Cake Thiruvila'}`,
      `Amount Paid      : INR ${(registration.feePaise / 100).toFixed(2)}`,
      `Payment Status   : ${registration.paymentStatus}`,
      `Transaction Ref  : ${payment?.gatewayPaymentId || payment?.gatewayOrderId || 'Verified'}`,
      `Registration Date: ${new Date(registration.createdAt).toLocaleString('en-IN')}`,
      `Event Date       : ${event?.eventDate || 'To Be Announced'}`,
      `Venue            : ${event?.venueName || 'To Be Announced'}`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${registration.registrationCode}-Receipt.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading || !registration) {
    return (
      <>
        <Navbar />
        <main id="main-content" className="flex-1 max-w-2xl mx-auto px-4 py-16">
          <div className="h-64 rounded-xl bg-white border border-[#D4A33D]/35 animate-pulse" />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929] py-12 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-xl border-2 border-[#D4A33D] shadow-editorial-lg overflow-hidden">
          <div className="bg-[#65000B] text-[#F8F5EF] px-6 py-8 text-center space-y-2 border-b border-[#D4A33D]/50">
            <CheckCircle2 className="w-12 h-12 text-[#D4A33D] mx-auto" />
            <h1 className="font-serif text-3xl sm:text-4xl font-bold">You&apos;re In!</h1>
            <p className="text-sm uppercase tracking-[0.22em] text-[#D4A33D] font-semibold">
              Welcome to Cake Thiruvila
            </p>
            <p className="text-sm text-[#F8F5EF]/85 max-w-md mx-auto pt-1">
              Your registration has been successfully confirmed. Get ready to celebrate your
              creativity with THEZAR.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="block text-xs text-[#57534E]">Participant Name</span>
                <span className="font-semibold">{registration.fullName}</span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Registration ID</span>
                <span className="font-mono font-bold text-[#65000B]">
                  {registration.registrationCode}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Event Name</span>
                <span className="font-semibold">{event?.name || 'Cake Thiruvila'}</span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Category</span>
                <span className="font-semibold">{registration.categoryName || 'General'}</span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Amount Paid</span>
                <span className="font-semibold text-[#65000B]">
                  ₹{(registration.feePaise / 100).toFixed(2)}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Payment Status</span>
                <span className="font-semibold text-emerald-700">{registration.paymentStatus}</span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Transaction Reference</span>
                <span className="font-mono text-xs break-all">
                  {payment?.gatewayPaymentId || payment?.gatewayOrderId || 'Verified'}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Registration Date</span>
                <span>{new Date(registration.createdAt).toLocaleDateString('en-IN')}</span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Event Date</span>
                <span>{event?.eventDate || 'To Be Announced'}</span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E]">Venue</span>
                <span>{event?.venueName || 'To Be Announced'}</span>
              </div>
            </div>

            <div className="gold-rule" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#65000B] hover:bg-[#470007] text-[#F8F5EF] text-sm font-semibold min-h-[44px]"
              >
                <LayoutDashboard className="w-4 h-4 text-[#D4A33D]" />
                <span>Go to My Dashboard</span>
              </Link>
              <Link
                href="/dashboard/pass"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold min-h-[44px]"
              >
                <Ticket className="w-4 h-4" />
                <span>View My Event Pass</span>
              </Link>
              <button
                type="button"
                onClick={handleDownloadReceipt}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md border border-[#65000B]/30 text-[#65000B] hover:bg-[#F8F5EF] text-sm font-semibold min-h-[44px] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Payment Receipt</span>
              </button>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md border border-[#D4A33D]/50 text-[#292929] hover:bg-[#F8F5EF] text-sm font-semibold min-h-[44px]"
              >
                <Home className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
