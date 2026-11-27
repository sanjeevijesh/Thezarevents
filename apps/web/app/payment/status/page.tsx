'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Clock, XCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

function PaymentStatusContent() {
  const searchParams = useSearchParams();
  const state = (searchParams.get('state') || 'pending').toLowerCase();

  const states: Record<
    string,
    { title: string; copy: string; icon: React.ComponentType<any>; color: string }
  > = {
    processing: {
      title: 'Processing Payment',
      copy: 'Your payment is being processed. We are checking your transaction status.',
      icon: Loader2,
      color: 'text-[#65000B]',
    },
    success: {
      title: 'Payment Successful',
      copy: 'Payment received! Your ₹100 registration fee has been successfully paid.',
      icon: CheckCircle2,
      color: 'text-emerald-700',
    },
    pending: {
      title: 'Payment Pending',
      copy: 'We are awaiting payment confirmation. Please check your dashboard before paying again.',
      icon: Clock,
      color: 'text-amber-700',
    },
    failed: {
      title: 'Payment Failed',
      copy: 'Your payment could not be completed. Please check your payment status before trying again.',
      icon: XCircle,
      color: 'text-[#B50918]',
    },
    cancelled: {
      title: 'Payment Cancelled',
      copy: 'Your payment was cancelled. You can resume your registration from your dashboard.',
      icon: AlertTriangle,
      color: 'text-[#9E741E]',
    },
  };

  const current = states[state] || states.pending;
  const Icon = current.icon;

  return (
    <div className="max-w-lg mx-auto px-4 py-16">
      <div className="bg-white rounded-xl p-8 border border-[#D4A33D]/45 shadow-editorial text-center space-y-5">
        <Icon className={`w-12 h-12 mx-auto ${current.color}`} />
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
          {current.title}
        </h1>
        <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">{current.copy}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center px-5 py-2.5 rounded-md bg-[#65000B] text-[#F8F5EF] text-sm font-semibold min-h-[44px]"
          >
            Go to Dashboard
          </Link>
          {(state === 'failed' || state === 'cancelled') && (
            <Link
              href="/payment"
              className="inline-flex items-center px-5 py-2.5 rounded-md bg-[#B50918] text-[#F8F5EF] text-sm font-semibold min-h-[44px]"
            >
              Retry Payment
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PaymentStatusPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF]">
        <Suspense fallback={<div className="p-12 text-center">Checking status...</div>}>
          <PaymentStatusContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
