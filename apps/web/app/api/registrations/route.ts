import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { z } from 'zod';
import { getSessionUser, isAdminRole } from '@/lib/server/auth';
import { generateNextRegistrationCode, getStore, updateStore } from '@/lib/server/store';
import { CAKE_THIRUVILA_CONFIG } from '@/lib/brand';

const registrationSchema = z.object({
  eventId: z.string().optional(),
  categoryId: z.string().min(1, 'Please select a competition category'),
  fullName: z.string().min(2, 'Full name is required').max(150),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Valid 10-digit Indian mobile number is required'),
  email: z.string().email('Valid email address is required'),
  district: z.string().min(2, 'District is required').max(100),
  city: z.string().min(2, 'City or town is required').max(100),
  dateOfBirth: z.string().optional(),
  guardianName: z.string().optional(),
  guardianPhone: z.string().optional(),
  cakeName: z.string().max(200).optional(),
  experienceLevel: z.enum(['HOME_BAKER', 'AMATEUR', 'PROFESSIONAL', 'STUDENT']).optional(),
  participantDescription: z.string().max(1000).optional(),
  specialRequirements: z.string().max(500).optional(),
  acceptPolicies: z.boolean().optional(),
  submitForPayment: z.boolean().optional(),
});

export async function GET(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });
  }

  const store = getStore();
  if (isAdminRole(user.role) && req.nextUrl.searchParams.get('scope') === 'all') {
    return NextResponse.json({ success: true, registrations: store.registrations });
  }

  const myRegistrations = store.registrations.filter((r) => r.userId === user.userId);
  const myPayments = store.payments.filter((p) => p.userId === user.userId);
  const myPasses = store.passes.filter((p) => p.userId === user.userId);

  return NextResponse.json({
    success: true,
    registrations: myRegistrations,
    payments: myPayments,
    passes: myPasses,
  });
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ success: false, error: 'Please log in to register' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = registrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Validation failed' },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const store = getStore();
    const targetEvent =
      (input.eventId ? store.events.find((e) => e.id === input.eventId) : null) ||
      store.events.find((e) => e.isFeatured);

    if (!targetEvent) {
      return NextResponse.json({ success: false, error: 'Featured event not found' }, { status: 404 });
    }

    if (targetEvent.status !== 'REGISTRATION_OPEN') {
      return NextResponse.json(
        {
          success: false,
          error: 'Registrations for Cake Thiruvila are currently closed. Stay connected with THEZAR for future updates.',
        },
        { status: 403 }
      );
    }

    const category = store.categories.find((c) => c.id === input.categoryId && c.eventId === targetEvent.id);
    if (!category || !category.registrationOpen) {
      return NextResponse.json({ success: false, error: 'Selected category is not available' }, { status: 400 });
    }

    if (input.submitForPayment && !input.acceptPolicies) {
      return NextResponse.json(
        { success: false, error: 'You must accept the event rules, Terms & Conditions, Privacy Policy and Refund Policy.' },
        { status: 400 }
      );
    }

    let savedReg: any = null;
    let duplicateConfirmed = false;

    updateStore((data) => {
      const existing = data.registrations.find(
        (r) => r.eventId === targetEvent.id && r.userId === user.userId
      );

      if (existing && existing.status === 'CONFIRMED' && existing.paymentStatus === 'PAID') {
        duplicateConfirmed = true;
        savedReg = existing;
        return;
      }

      const now = new Date().toISOString();
      if (existing) {
        existing.categoryId = category.id;
        existing.categoryName = category.name;
        existing.fullName = input.fullName;
        existing.phone = input.phone;
        existing.email = input.email;
        existing.district = input.district;
        existing.city = input.city;
        existing.dateOfBirth = input.dateOfBirth || null;
        existing.guardianName = input.guardianName || null;
        existing.guardianPhone = input.guardianPhone || null;
        existing.cakeName = input.cakeName || null;
        existing.experienceLevel = input.experienceLevel || 'HOME_BAKER';
        existing.participantDescription = input.participantDescription || null;
        existing.specialRequirements = input.specialRequirements || null;
        existing.feePaise = CAKE_THIRUVILA_CONFIG.feePaise; // Always server-enforced
        existing.status = input.submitForPayment ? 'PENDING_PAYMENT' : 'DRAFT';
        if (input.acceptPolicies) {
          existing.policyVersionAccepted = 'v1.0-2026';
          existing.consentAcceptedAt = now;
        }
        existing.updatedAt = now;
        savedReg = existing;
      } else {
        const regCode = generateNextRegistrationCode(data, targetEvent.code);
        const created = {
          id: crypto.randomUUID(),
          registrationCode: regCode,
          eventId: targetEvent.id,
          userId: user.userId,
          categoryId: category.id,
          categoryName: category.name,
          fullName: input.fullName,
          phone: input.phone,
          email: input.email,
          district: input.district,
          city: input.city,
          dateOfBirth: input.dateOfBirth || null,
          guardianName: input.guardianName || null,
          guardianPhone: input.guardianPhone || null,
          cakeName: input.cakeName || null,
          experienceLevel: input.experienceLevel || 'HOME_BAKER',
          participantDescription: input.participantDescription || null,
          specialRequirements: input.specialRequirements || null,
          feePaise: CAKE_THIRUVILA_CONFIG.feePaise, // Server-enforced ₹100.00
          currency: 'INR',
          status: input.submitForPayment ? ('PENDING_PAYMENT' as const) : ('DRAFT' as const),
          paymentStatus: 'UNPAID' as const,
          eligibilityStatus: 'PENDING_REVIEW' as const,
          policyVersionAccepted: input.acceptPolicies ? 'v1.0-2026' : null,
          consentAcceptedAt: input.acceptPolicies ? now : null,
          createdAt: now,
          updatedAt: now,
        };
        data.registrations.push(created);
        savedReg = created;
      }
    });

    if (duplicateConfirmed) {
      return NextResponse.json(
        {
          success: false,
          error: 'You already have a confirmed registration for Cake Thiruvila.',
          registration: savedReg,
        },
        { status: 409 }
      );
    }

    return NextResponse.json({ success: true, registration: savedReg });
  } catch (err) {
    console.error('[registrations POST] error:', err);
    return NextResponse.json({ success: false, error: 'Failed to save registration' }, { status: 500 });
  }
}
