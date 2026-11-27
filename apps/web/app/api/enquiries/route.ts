import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { z } from 'zod';
import { getSessionUser, isAdminRole } from '@/lib/server/auth';
import { appendAuditLog, getStore, updateStore } from '@/lib/server/store';

const enquirySchema = z.object({
  fullName: z.string().min(2, 'Full name is required').max(150),
  phone: z.string().min(8, 'Valid mobile number is required').max(20),
  email: z.string().email('Valid email address is required'),
  registrationCode: z.string().max(30).optional(),
  category: z.string().min(2).max(80),
  subject: z.string().min(3, 'Subject is required').max(250),
  message: z.string().min(10, 'Please enter at least 10 characters').max(2000),
  consentAccepted: z.boolean().refine((v) => v === true, 'Consent is required'),
  website: z.string().max(0).optional(), // Honeypot spam protection
});

export async function GET() {
  const user = await getSessionUser();
  if (!user || !isAdminRole(user.role)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }
  const store = getStore();
  return NextResponse.json({ success: true, enquiries: store.enquiries });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid enquiry submission' },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const enquiry = {
      id: crypto.randomUUID(),
      fullName: input.fullName,
      phone: input.phone,
      email: input.email,
      registrationCode: input.registrationCode || null,
      category: input.category,
      subject: input.subject,
      message: input.message,
      consentAccepted: input.consentAccepted,
      status: 'OPEN' as const,
      createdAt: new Date().toISOString(),
    };

    updateStore((data) => {
      data.enquiries.unshift(enquiry);
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you for reaching out to THEZAR. Our team will review your enquiry and get back to you.',
      enquiryId: enquiry.id,
    });
  } catch (err) {
    console.error('[enquiries POST] error:', err);
    return NextResponse.json({ success: false, error: 'Failed to submit enquiry' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const user = await getSessionUser();
  if (!user || !isAdminRole(user.role)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { enquiryId, status, adminNotes } = body;
    updateStore((data) => {
      const target = data.enquiries.find((e) => e.id === enquiryId);
      if (!target) return;
      if (status) target.status = status;
      if (adminNotes !== undefined) target.adminNotes = adminNotes;
      appendAuditLog(data, {
        actorId: user.userId,
        actorRole: user.role,
        action: 'UPDATE_ENQUIRY',
        entityType: 'ENQUIRY',
        entityId: target.id,
        details: { status },
      });
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[enquiries PATCH] error:', err);
    return NextResponse.json({ success: false, error: 'Failed to update enquiry' }, { status: 500 });
  }
}
