'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Save,
  AlertCircle,
  Lock,
  Edit3,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import type { EventCategory, EventRegistration, ThezarEvent } from '@/lib/types';

function RegisterWizardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedCatSlug = searchParams.get('category');

  const [loading, setLoading] = useState(true);
  const [authUser, setAuthUser] = useState<any>(null);
  const [event, setEvent] = useState<ThezarEvent | null>(null);
  const [categories, setCategories] = useState<EventCategory[]>([]);
  const [existingReg, setExistingReg] = useState<EventRegistration | null>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    district: 'Thoothukudi',
    city: 'Kovilpatti',
    dateOfBirth: '',
    guardianName: '',
    guardianPhone: '',
    categoryId: '',
    cakeName: '',
    experienceLevel: 'HOME_BAKER' as 'HOME_BAKER' | 'AMATEUR' | 'PROFESSIONAL' | 'STUDENT',
    participantDescription: '',
    specialRequirements: '',
    acceptPolicies: false,
  });

  useEffect(() => {
    async function load() {
      try {
        const [sessRes, evtRes] = await Promise.all([
          fetch('/api/auth/session'),
          fetch('/api/events'),
        ]);
        const sess = await sessRes.json();
        const evtData = await evtRes.json();

        if (evtData?.featuredEvent) setEvent(evtData.featuredEvent);
        if (evtData?.categories) {
          setCategories(evtData.categories);
          const pre = evtData.categories.find((c: EventCategory) => c.slug === preselectedCatSlug);
          if (pre) {
            setForm((f) => ({ ...f, categoryId: pre.id }));
          } else if (evtData.categories[0]) {
            setForm((f) => ({ ...f, categoryId: f.categoryId || evtData.categories[0].id }));
          }
        }

        if (sess?.authenticated && sess.user) {
          setAuthUser(sess.user);
          setForm((f) => ({
            ...f,
            fullName: f.fullName || sess.user.fullName || '',
            phone: f.phone || sess.user.phone || '',
            email: f.email || sess.user.email || '',
          }));

          const regRes = await fetch('/api/registrations');
          const regData = await regRes.json();
          if (regData?.registrations?.[0]) {
            const reg: EventRegistration = regData.registrations[0];
            setExistingReg(reg);
            setForm((f) => ({
              ...f,
              fullName: reg.fullName || f.fullName,
              phone: reg.phone || f.phone,
              email: reg.email || f.email,
              district: reg.district || '',
              city: reg.city || '',
              dateOfBirth: reg.dateOfBirth || '',
              guardianName: reg.guardianName || '',
              guardianPhone: reg.guardianPhone || '',
              categoryId: reg.categoryId || f.categoryId,
              cakeName: reg.cakeName || '',
              experienceLevel: (reg.experienceLevel as any) || 'HOME_BAKER',
              participantDescription: reg.participantDescription || '',
              specialRequirements: reg.specialRequirements || '',
              acceptPolicies: Boolean(reg.consentAcceptedAt),
            }));
          }
        }
      } catch {
        setError('Unable to load registration details. Please refresh.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [preselectedCatSlug]);

  const validateStep1 = () => {
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return false;
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!form.district.trim() || !form.city.trim()) {
      setError('Please enter your district and city/town.');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!form.categoryId) {
      setError('Please select a competition category.');
      return false;
    }
    return true;
  };

  const handleSave = async (submitForPayment: boolean) => {
    setError(null);
    setSavedNotice(null);

    if (!validateStep1() || !validateStep2()) return;
    if (submitForPayment && !form.acceptPolicies) {
      setError(
        'Please confirm that your details are accurate and accept the event rules, Terms & Conditions, Privacy Policy and Refund Policy.'
      );
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: event?.id,
          ...form,
          submitForPayment,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Could not save registration.');
        return;
      }
      setExistingReg(data.registration);
      if (submitForPayment) {
        router.push('/payment');
      } else {
        setSavedNotice(`Draft saved! Registration ID: ${data.registration.registrationCode}`);
      }
    } catch {
      setError('Network error while saving registration.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="h-64 rounded-xl bg-white border border-[#D4A33D]/35 animate-pulse" />
      </div>
    );
  }

  if (event && event.status !== 'REGISTRATION_OPEN') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl p-8 border border-[#D4A33D]/45 text-center space-y-4">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
            Registrations Closed
          </h1>
          <p className="text-sm sm:text-base text-[#57534E]">
            Registrations for Cake Thiruvila are currently closed. Stay connected with THEZAR for
            future updates.
          </p>
          <Link
            href="/events/cake-thiruvila"
            className="inline-flex items-center px-6 py-3 rounded-md bg-[#65000B] text-[#F8F5EF] text-sm font-semibold"
          >
            Back to Event Page
          </Link>
        </div>
      </div>
    );
  }

  if (!authUser) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl p-8 border border-[#D4A33D]/45 shadow-editorial text-center space-y-5">
          <Lock className="w-10 h-10 text-[#65000B] mx-auto" />
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
            Sign In to Start Your Registration
          </h1>
          <p className="text-sm sm:text-base text-[#57534E]">
            Verify your mobile number to create your Cake Thiruvila registration, save progress, and
            receive your Digital QR Event Pass.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Link
              href="/login?next=/contestant/register"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold min-h-[44px]"
            >
              <span>Login with Mobile OTP</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/signup?next=/contestant/register"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-[#65000B] text-[#65000B] text-sm font-semibold min-h-[44px]"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (existingReg?.status === 'CONFIRMED' && existingReg?.paymentStatus === 'PAID') {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl p-8 border-2 border-[#D4A33D] shadow-editorial text-center space-y-5">
          <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#65000B]">
            Registration Already Confirmed
          </h1>
          <p className="text-sm sm:text-base text-[#57534E]">
            Your registration (<strong className="text-[#65000B]">{existingReg.registrationCode}</strong>) for
            Cake Thiruvila is already confirmed and paid.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/dashboard/pass"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#65000B] text-[#F8F5EF] text-sm font-semibold min-h-[44px]"
            >
              View My Event Pass
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center px-6 py-3 rounded-md border border-[#65000B]/30 text-[#65000B] text-sm font-semibold min-h-[44px]"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const selectedCat = categories.find((c) => c.id === form.categoryId);
  const stepsList = [
    { num: 1, label: 'Personal Info' },
    { num: 2, label: 'Event Details' },
    { num: 3, label: 'Review & Confirm' },
    { num: 4, label: 'Payment (₹100)' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E741E]">
          CAKE THIRUVILA • KOVILPATTI • FEE: ₹100
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#65000B]">
          Your Sweet Journey Starts Here
        </h1>
        <p className="text-sm sm:text-base text-[#57534E] max-w-2xl mx-auto">
          Complete your registration for Cake Thiruvila in Kovilpatti and take the first step
          towards showcasing your creativity.
        </p>
      </div>

      {/* 4-Step Progress Indicator */}
      <nav aria-label="Registration steps" className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stepsList.map((s) => {
          const isCurrent = step === s.num;
          const isDone = step > s.num;
          return (
            <div
              key={s.num}
              className={`p-3 rounded-lg border text-center transition-colors ${
                isCurrent
                  ? 'bg-[#65000B] text-[#F8F5EF] border-[#65000B]'
                  : isDone
                  ? 'bg-white text-[#65000B] border-[#D4A33D]'
                  : 'bg-white/60 text-[#57534E] border-[#D4A33D]/30'
              }`}
            >
              <span className="block text-[11px] uppercase tracking-wider opacity-80">
                Step 0{s.num}
              </span>
              <span className="font-serif text-sm font-bold">{s.label}</span>
            </div>
          );
        })}
      </nav>

      {/* Form Card */}
      <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#D4A33D]/45 shadow-editorial space-y-6">
        {error && (
          <div
            role="alert"
            className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-2.5"
          >
            <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {savedNotice && (
          <div
            role="status"
            className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-2.5"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <span>{savedNotice}</span>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl font-bold text-[#65000B]">
              Step 1: Personal Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="reg-fullname" className="block text-xs font-semibold text-[#292929]">
                  Full Name *
                </label>
                <input
                  id="reg-fullname"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-phone" className="block text-xs font-semibold text-[#292929]">
                  Verified Mobile Number *
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-email" className="block text-xs font-semibold text-[#292929]">
                  Email Address *
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-dob" className="block text-xs font-semibold text-[#292929]">
                  Date of Birth (Optional)
                </label>
                <input
                  id="reg-dob"
                  type="date"
                  value={form.dateOfBirth}
                  onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-district" className="block text-xs font-semibold text-[#292929]">
                  District *
                </label>
                <input
                  id="reg-district"
                  type="text"
                  required
                  placeholder="e.g. Tirunelveli, Chennai, Madurai"
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-city" className="block text-xs font-semibold text-[#292929]">
                  City or Town *
                </label>
                <input
                  id="reg-city"
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-gname" className="block text-xs font-semibold text-[#292929]">
                  Guardian Name (If minor / applicable)
                </label>
                <input
                  id="reg-gname"
                  type="text"
                  value={form.guardianName}
                  onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-gphone" className="block text-xs font-semibold text-[#292929]">
                  Guardian Contact (If applicable)
                </label>
                <input
                  id="reg-gphone"
                  type="tel"
                  value={form.guardianPhone}
                  onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-[#D4A33D]/20">
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  if (validateStep1()) setStep(2);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold min-h-[44px] cursor-pointer"
              >
                <span>Continue to Event Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl font-bold text-[#65000B]">
              Step 2: Event Details
            </h2>

            <div className="p-4 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/35 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#57534E] block">
                  Selected Event • Event Location: Kovilpatti, Tamil Nadu
                </span>
                <span className="font-serif text-lg font-bold text-[#65000B]">
                  Cake Thiruvila (கேக் திருவிழா)
                </span>
              </div>
              <span className="font-serif text-lg font-bold text-[#B50918]">₹100.00</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="reg-cat" className="block text-xs font-semibold text-[#292929]">
                  Competition Category *
                </label>
                <select
                  id="reg-cat"
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-cake" className="block text-xs font-semibold text-[#292929]">
                  Cake Name / Concept Title (Optional)
                </label>
                <input
                  id="reg-cake"
                  type="text"
                  placeholder="e.g. Velvet Rose Millets Cake"
                  value={form.cakeName}
                  onChange={(e) => setForm({ ...form, cakeName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-exp" className="block text-xs font-semibold text-[#292929]">
                  Experience Level
                </label>
                <select
                  id="reg-exp"
                  value={form.experienceLevel}
                  onChange={(e) => setForm({ ...form, experienceLevel: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                >
                  <option value="HOME_BAKER">Home Baker</option>
                  <option value="AMATEUR">Amateur / Enthusiast</option>
                  <option value="STUDENT">Culinary Student</option>
                  <option value="PROFESSIONAL">Professional Baker / Pastry Artist</option>
                </select>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="reg-desc" className="block text-xs font-semibold text-[#292929]">
                  Brief Description of Your Creation / Baking Background (Optional)
                </label>
                <textarea
                  id="reg-desc"
                  rows={3}
                  value={form.participantDescription}
                  onChange={(e) => setForm({ ...form, participantDescription: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="reg-req" className="block text-xs font-semibold text-[#292929]">
                  Special Requirements / Accessibility Notes (Optional)
                </label>
                <input
                  id="reg-req"
                  type="text"
                  value={form.specialRequirements}
                  onChange={(e) => setForm({ ...form, specialRequirements: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#D4A33D]/50 bg-[#F8F5EF]/40 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D4A33D]/20">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#65000B]/30 text-[#65000B] text-sm font-semibold min-h-[44px] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#D4A33D] text-[#65000B] text-sm font-semibold min-h-[44px] cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Draft</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    if (validateStep2()) setStep(3);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold min-h-[44px] cursor-pointer"
                >
                  <span>Review Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#65000B]">
              Step 3: Review and Confirmation
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/35 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-base font-bold text-[#65000B]">
                    Personal Information
                  </h3>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#B50918] cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
                <p className="text-sm text-[#292929]"><strong>Name:</strong> {form.fullName}</p>
                <p className="text-sm text-[#292929]"><strong>Mobile:</strong> +91 {form.phone}</p>
                <p className="text-sm text-[#292929]"><strong>Email:</strong> {form.email}</p>
                <p className="text-sm text-[#292929]">
                  <strong>Location:</strong> {form.city}, {form.district}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/35 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-base font-bold text-[#65000B]">Event Details</h3>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#B50918] cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
                <p className="text-sm text-[#292929]"><strong>Event:</strong> Cake Thiruvila</p>
                <p className="text-sm text-[#292929]"><strong>Event Location:</strong> Kovilpatti, Tamil Nadu</p>
                <p className="text-sm text-[#292929]">
                  <strong>Category:</strong> {selectedCat?.name || 'Selected Category'}
                </p>
                {form.cakeName && (
                  <p className="text-sm text-[#292929]"><strong>Cake Title:</strong> {form.cakeName}</p>
                )}
                <p className="text-sm text-[#65000B] font-bold pt-1">
                  Registration Fee: ₹100.00
                </p>
              </div>
            </div>

            <label className="flex items-start gap-3 p-4 rounded-lg bg-[#F8F5EF] border border-[#D4A33D]/50 text-xs sm:text-sm text-[#292929] cursor-pointer">
              <input
                type="checkbox"
                checked={form.acceptPolicies}
                onChange={(e) => setForm({ ...form, acceptPolicies: e.target.checked })}
                className="mt-1 accent-[#65000B]"
              />
              <span>
                I confirm that the information provided is accurate, and I agree to the{' '}
                <Link href="/rules" className="text-[#65000B] underline font-semibold">
                  event rules
                </Link>
                ,{' '}
                <Link href="/terms-and-conditions" className="text-[#65000B] underline font-semibold">
                  Terms &amp; Conditions
                </Link>
                ,{' '}
                <Link href="/privacy-policy" className="text-[#65000B] underline font-semibold">
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link href="/refund-policy" className="text-[#65000B] underline font-semibold">
                  Refund Policy
                </Link>
                .
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D4A33D]/20">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#65000B]/30 text-[#65000B] text-sm font-semibold min-h-[44px] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave(true)}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#B50918] hover:bg-[#960613] text-[#F8F5EF] text-sm font-semibold min-h-[48px] disabled:opacity-60 cursor-pointer"
              >
                <span>{saving ? 'Saving...' : 'Proceed to Payment • ₹100'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F8F5EF] text-[#292929]">
        <Suspense fallback={<div className="p-12 text-center">Loading registration...</div>}>
          <RegisterWizardContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
