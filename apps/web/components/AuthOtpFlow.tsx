'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { THEZAR_BRAND } from '@/lib/brand';

interface AuthOtpFlowProps {
  mode: 'login' | 'signup' | 'verify';
}

export function AuthOtpFlow({ mode }: AuthOtpFlowProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/contestant/register';

  const [step, setStep] = useState<'form' | 'otp'>(mode === 'verify' ? 'otp' : 'form');
  const [phone, setPhone] = useState(searchParams.get('phone') || '');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [cooldown, setCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const sendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setInfo(null);
    setDevOtpHint(null);

    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: cleanPhone,
          ...(mode === 'signup' ? { fullName, email } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Could not send OTP.');
      } else {
        setPhone(cleanPhone);
        setStep('otp');
        setCooldown(30);
        setInfo(data.message);
        if (data.devMode && data.devOtp) {
          setDevOtpHint(data.devOtp);
        }
        setTimeout(() => inputRefs.current[0]?.focus(), 100);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const updated = [...otpDigits];
    updated[index] = digit;
    setOtpDigits(updated);
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length > 0) {
      e.preventDefault();
      const arr = pasted.split('').concat(Array(6).fill('')).slice(0, 6);
      setOtpDigits(arr);
      const focusIdx = Math.min(pasted.length, 5);
      inputRefs.current[focusIdx]?.focus();
    }
  };

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const otp = otpDigits.join('');
    if (!/^\d{6}$/.test(otp)) {
      setError('Please enter the 6-digit verification code.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone,
          otp,
          ...(fullName ? { fullName } : {}),
          ...(email ? { email } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Verification failed.');
      } else {
        router.push(nextPath);
        router.refresh();
      }
    } catch {
      setError('Network error during verification.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-[#F8F5EF]">
      <div className="w-full max-w-md bg-white rounded-xl border border-[#D4A33D]/45 shadow-editorial-lg overflow-hidden">
        {/* Header */}
        <div className="bg-[#65000B] text-[#F8F5EF] px-6 py-6 border-b border-[#D4A33D]/40 text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <img
              src={THEZAR_BRAND.logo}
              alt={THEZAR_BRAND.logoAlt}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover border border-[#D4A33D]"
            />
            <span className="font-serif text-xl font-bold tracking-wider">THEZAR</span>
          </Link>

          {step === 'otp' ? (
            <>
              <h1 className="font-serif text-2xl font-bold pt-2">Verify Your Mobile Number</h1>
              <p className="text-xs text-[#F8F5EF]/80">
                Enter the verification code sent to +91 {phone} to continue securely.
              </p>
            </>
          ) : mode === 'signup' ? (
            <>
              <h1 className="font-serif text-2xl font-bold pt-2">Begin Your Journey with THEZAR</h1>
              <p className="text-xs text-[#F8F5EF]/80">
                Create your account and discover exciting opportunities to showcase your talent.
              </p>
            </>
          ) : (
            <>
              <h1 className="font-serif text-2xl font-bold pt-2">Welcome Back!</h1>
              <p className="text-xs text-[#F8F5EF]/80">Your Cake Thiruvila journey awaits.</p>
            </>
          )}
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-5">
          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-900 text-xs sm:text-sm flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {info && (
            <div
              role="status"
              className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p>{info}</p>
                {devOtpHint && (
                  <p className="font-mono font-bold mt-1 text-emerald-950">
                    Dev Mode OTP: {devOtpHint}
                  </p>
                )}
              </div>
            </div>
          )}

          {step === 'form' ? (
            <form onSubmit={sendOtp} className="space-y-4">
              {mode === 'signup' && (
                <>
                  <div className="space-y-1.5">
                    <label htmlFor="auth-fullname" className="block text-xs font-semibold text-[#292929]">
                      Full Name *
                    </label>
                    <input
                      id="auth-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="auth-email" className="block text-xs font-semibold text-[#292929]">
                      Email Address *
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                    />
                  </div>
                </>
              )}

              <div className="space-y-1.5">
                <label htmlFor="auth-phone" className="block text-xs font-semibold text-[#292929]">
                  Mobile Number *
                </label>
                <div className="flex rounded-md border border-[#D4A33D]/50 overflow-hidden bg-[#F8F5EF]/40 focus-within:border-[#65000B]">
                  <span className="px-3.5 py-2.5 bg-[#F2ECE1] text-sm font-semibold text-[#65000B] border-r border-[#D4A33D]/40">
                    +91
                  </span>
                  <input
                    id="auth-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="9876543210"
                    className="w-full px-3.5 py-2.5 bg-transparent text-sm focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold transition-colors min-h-[44px] disabled:opacity-60 cursor-pointer"
              >
                <span>{loading ? 'Sending OTP...' : 'Send OTP'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-2 text-center text-xs text-[#57534E] space-y-2">
                {mode === 'login' ? (
                  <p>
                    New to THEZAR?{' '}
                    <Link href="/signup" className="font-semibold text-[#65000B] hover:underline">
                      Create Account
                    </Link>
                  </p>
                ) : (
                  <p>
                    Already have an account?{' '}
                    <Link href="/login" className="font-semibold text-[#65000B] hover:underline">
                      Login
                    </Link>
                  </p>
                )}
              </div>
            </form>
          ) : (
            <form onSubmit={verifyOtp} className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`OTP digit ${idx + 1}`}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    onPaste={handleOtpPaste}
                    className="w-11 h-12 sm:w-12 sm:h-13 text-center font-serif text-xl font-bold text-[#65000B] rounded-md border border-[#D4A33D]/60 bg-[#F8F5EF]/50 focus:border-[#65000B]"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold transition-colors min-h-[44px] disabled:opacity-60 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{loading ? 'Verifying...' : 'Verify & Continue'}</span>
              </button>

              <div className="flex items-center justify-between text-xs text-[#57534E]">
                <button
                  type="button"
                  onClick={() => {
                    setStep('form');
                    setOtpDigits(['', '', '', '', '', '']);
                    setError(null);
                  }}
                  className="hover:text-[#65000B] underline cursor-pointer"
                >
                  Change mobile number
                </button>
                <button
                  type="button"
                  disabled={cooldown > 0 || loading}
                  onClick={() => sendOtp()}
                  className="font-semibold text-[#65000B] disabled:opacity-50 cursor-pointer"
                >
                  {cooldown > 0 ? `Resend OTP in ${cooldown}s` : 'Resend OTP'}
                </button>
              </div>
            </form>
          )}

          <div className="pt-4 border-t border-[#D4A33D]/20 flex items-center justify-between text-xs text-[#57534E]">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[#65000B]">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#65000B] underline">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
