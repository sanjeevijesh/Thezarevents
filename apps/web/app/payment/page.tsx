'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, AlertCircle, CreditCard, CheckCircle2 } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import type { EventRegistration } from '@/lib/types';

declare global {
  interface Window {
    Razorpay?: any;
  }
}

export default function PaymentPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [registration, setRegistration] = useState<EventRegistration | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [testOrder, setTestOrder] = useState<{
    gatewayOrderId: string;
    receiptNumber: string;
    isTestMode: boolean;
  } | null>(null);

  useEffect(() => {
    fetch('/api/registrations')
      .then((r) => {
        if (r.status === 401) {
          router.push('/login?next=/payment');
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (!data) return;
        const reg: EventRegistration | undefined = data.registrations?.[0];
        if (!reg) {
          router.push('/contestant/register');
          return;
        }
        if (reg.paymentStatus === 'PAID' && reg.status === 'CONFIRMED') {
          router.push('/registration-success');
          return;
        }
        setRegistration(reg);
      })
      .catch(() => setError('Unable to load registration details.'))
      .finally(() => setLoading(false));
  }, [router]);

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window !== 'undefined' && window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayNow = async () => {
    if (!registration) return;
    setProcessing(true);
    setError(null);

    try {
      const orderRes = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ registrationId: registration.id }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.success) {
        setError(orderData.error || 'Could not initiate payment order.');
        setProcessing(false);
        return;
      }

      const { order, prefill } = orderData;

      if (order.gatewayConfigured && order.keyId) {
        const sdkLoaded = await loadRazorpayScript();
        if (!sdkLoaded) {
          setError('Unable to load payment checkout SDK. Please check your connection.');
          setProcessing(false);
          return;
        }

        const rzp = new window.Razorpay({
          key: order.keyId,
          amount: order.amountPaise,
          currency: order.currency,
          name: 'THEZAR Events',
          description: 'Cake Thiruvila Registration Fee',
          order_id: order.gatewayOrderId,
          prefill,
          theme: { color: '#65000B' },
          handler: async (response: any) => {
            const verifyRes = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              router.push('/registration-success');
            } else {
              router.push('/payment/status?state=failed');
            }
          },
          modal: {
            ondismiss: async () => {
              await fetch('/api/payments/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  razorpay_order_id: order.gatewayOrderId,
                  outcome: 'CANCELLED',
                }),
              });
              router.push('/payment/status?state=cancelled');
            },
          },
        });

        rzp.on('payment.failed', async () => {
          await fetch('/api/payments/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: order.gatewayOrderId,
              outcome: 'FAILED',
            }),
          });
          router.push('/payment/status?state=failed');
        });

        rzp.open();
        setProcessing(false);
      } else {
        // Explicit Development Test Mode when Razorpay keys are not yet configured
        setTestOrder({
          gatewayOrderId: order.gatewayOrderId,
          receiptNumber: order.receiptNumber,
          isTestMode: true,
        });
        setProcessing(false);
      }
    } catch {
      setError('Network error while starting payment.');
      setProcessing(false);
    }
  };

  const handleTestOutcome = async (outcome: 'TEST_SUCCESS' | 'FAILED' | 'CANCELLED') => {
    if (!testOrder) return;
    setProcessing(true);
    setError(null);
    try {
      const res = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_order_id: testOrder.gatewayOrderId,
          outcome,
        }),
      });
      const data = await res.json();
      if (data.success) {
        router.push('/registration-success');
      } else if (outcome === 'CANCELLED') {
        router.push('/payment/status?state=cancelled');
      } else {
        router.push('/payment/status?state=failed');
      }
    } catch {
      setError('Could not complete test payment verification.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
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
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E741E]">
              SECURE CHECKOUT
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#65000B]">
              Complete Your Registration
            </h1>
            <p className="text-sm text-[#57534E]">
              You&apos;re one step closer to being part of Cake Thiruvila. Complete your registration
              fee payment to confirm your participation, subject to applicable eligibility
              requirements.
            </p>
          </div>

          <div className="bg-white rounded-xl border-2 border-[#D4A33D]/70 p-6 sm:p-8 shadow-editorial-lg space-y-6">
            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-900 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Order Summary */}
            <div className="space-y-3 border-b border-[#D4A33D]/25 pb-5">
              <h2 className="font-serif text-lg font-bold text-[#65000B]">Order Summary</h2>
              <div className="flex justify-between text-sm">
                <span className="text-[#57534E]">Participant</span>
                <span className="font-semibold">{registration?.fullName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#57534E]">Registration ID</span>
                <span className="font-mono font-semibold text-[#65000B]">
                  {registration?.registrationCode}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#57534E]">Event</span>
                <span className="font-semibold">Cake Thiruvila</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#57534E]">Registration Fee</span>
                <span className="font-semibold">₹100.00</span>
              </div>
              <div className="gold-rule my-2" />
              <div className="flex justify-between items-center text-base font-bold text-[#65000B]">
                <span>Total Payable</span>
                <span className="font-serif text-2xl">₹100.00</span>
              </div>
            </div>

            {testOrder ? (
              <div className="p-4 rounded-lg bg-amber-50 border border-amber-300 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    Development Test Mode Checkout
                  </p>
                  <p className="text-xs text-amber-800">
                    Live Razorpay credentials are not configured in this environment. Order{' '}
                    <span className="font-mono font-semibold">{testOrder.gatewayOrderId}</span> was
                    created in test mode.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    disabled={processing}
                    onClick={() => handleTestOutcome('TEST_SUCCESS')}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold cursor-pointer min-h-[44px]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Complete Test Payment (₹100.00)</span>
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={processing}
                      onClick={() => handleTestOutcome('FAILED')}
                      className="py-2.5 rounded-md border border-red-300 text-red-800 text-xs font-semibold hover:bg-red-50 cursor-pointer"
                    >
                      Simulate Failed
                    </button>
                    <button
                      type="button"
                      disabled={processing}
                      onClick={() => handleTestOutcome('CANCELLED')}
                      className="py-2.5 rounded-md border border-gray-300 text-gray-700 text-xs font-semibold hover:bg-gray-50 cursor-pointer"
                    >
                      Cancel Payment
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                disabled={processing}
                onClick={handlePayNow}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-base font-semibold border border-[#D4A33D]/40 transition-colors min-h-[48px] disabled:opacity-60 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>{processing ? 'Preparing Secure Checkout...' : 'Pay ₹100 Securely'}</span>
              </button>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#57534E] pt-1">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#65000B]" />
                <span>UPI • Cards • NetBanking</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5 text-[#65000B]" />
                <span>256-bit Encrypted Checkout</span>
              </span>
            </div>

            <div className="text-center">
              <Link href="/dashboard" className="text-xs text-[#65000B] hover:underline">
                Return to Participant Dashboard
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
