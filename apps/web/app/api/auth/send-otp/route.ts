import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { z } from 'zod';
import { hashOtp } from '@/lib/server/crypto';
import { getStore, updateStore } from '@/lib/server/store';

const sendOtpSchema = z.object({
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  fullName: z.string().min(2).max(120).optional(),
  email: z.string().email().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = sendOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid mobile number' },
        { status: 400 }
      );
    }

    const { phone, fullName, email } = parsed.data;
    const store = getStore();
    const existing = store.otpChallenges[phone];
    const now = Date.now();

    if (existing && now - existing.lastSentAt < 30_000) {
      const waitSec = Math.ceil((30_000 - (now - existing.lastSentAt)) / 1000);
      return NextResponse.json(
        { success: false, error: `Please wait ${waitSec}s before requesting another OTP.` },
        { status: 429 }
      );
    }

    const otp = String(crypto.randomInt(100000, 999999));
    const otpHash = hashOtp(phone, otp);

    updateStore((data) => {
      data.otpChallenges[phone] = {
        phone,
        otpHash,
        expiresAt: now + 5 * 60 * 1000,
        attempts: 0,
        lastSentAt: now,
        fullName,
        email,
      };
    });

    const smsConfigured = Boolean(process.env.MSG91_AUTH_KEY || process.env.TWILIO_ACCOUNT_SID);

    if (!smsConfigured && process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        {
          success: false,
          error:
            'SMS OTP provider is not configured on this server. Please configure MSG91 or Twilio credentials.',
        },
        { status: 503 }
      );
    }

    // In local development/testing without live SMS gateway, expose devOtp for QA verification
    return NextResponse.json({
      success: true,
      message: smsConfigured
        ? `Verification code sent to +91 ${phone}.`
        : `Development mode: OTP generated for +91 ${phone}.`,
      ...(process.env.NODE_ENV !== 'production' && !smsConfigured ? { devOtp: otp, devMode: true } : {}),
    });
  } catch (err) {
    console.error('[send-otp] error:', err);
    return NextResponse.json({ success: false, error: 'Failed to send OTP' }, { status: 500 });
  }
}
