import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { z } from 'zod';
import { verifyOtpHash } from '@/lib/server/crypto';
import { setSessionCookie } from '@/lib/server/auth';
import { getStore, updateStore } from '@/lib/server/store';
import type { UserAccount } from '@/lib/types';

const verifySchema = z.object({
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid mobile number'),
  otp: z.string().regex(/^\d{6}$/, 'Enter the 6-digit verification code'),
  fullName: z.string().min(2).max(120).optional(),
  email: z.string().email().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid verification payload' },
        { status: 400 }
      );
    }

    const { phone, otp, fullName, email } = parsed.data;
    const store = getStore();
    const challenge = store.otpChallenges[phone];

    if (!challenge) {
      return NextResponse.json(
        { success: false, error: 'No active verification request found. Please request a new OTP.' },
        { status: 400 }
      );
    }

    if (Date.now() > challenge.expiresAt) {
      updateStore((d) => {
        delete d.otpChallenges[phone];
      });
      return NextResponse.json(
        { success: false, error: 'Verification code has expired. Please request a new OTP.' },
        { status: 400 }
      );
    }

    if (challenge.attempts >= 5) {
      return NextResponse.json(
        { success: false, error: 'Too many invalid attempts. Please request a new OTP.' },
        { status: 429 }
      );
    }

    const isValid = verifyOtpHash(phone, otp, challenge.otpHash);
    if (!isValid) {
      updateStore((d) => {
        if (d.otpChallenges[phone]) {
          d.otpChallenges[phone].attempts += 1;
        }
      });
      return NextResponse.json(
        { success: false, error: 'Incorrect verification code. Please check and try again.' },
        { status: 401 }
      );
    }

    let userAccount: UserAccount | undefined;
    updateStore((data) => {
      delete data.otpChallenges[phone];
      let existing = data.users.find((u) => u.phone === phone);
      if (!existing) {
        existing = {
          id: crypto.randomUUID(),
          fullName: fullName || challenge.fullName || 'THEZAR Participant',
          phone,
          email: email || challenge.email || '',
          role: 'PARTICIPANT',
          phoneVerified: true,
          createdAt: new Date().toISOString(),
        };
        data.users.push(existing);
      } else {
        existing.phoneVerified = true;
        if (fullName) existing.fullName = fullName;
        if (email) existing.email = email;
      }
      userAccount = existing;
    });

    if (!userAccount) {
      return NextResponse.json({ success: false, error: 'Account creation failed' }, { status: 500 });
    }

    await setSessionCookie({
      userId: userAccount.id,
      fullName: userAccount.fullName,
      phone: userAccount.phone,
      email: userAccount.email,
      role: userAccount.role,
    });

    return NextResponse.json({
      success: true,
      user: {
        userId: userAccount.id,
        fullName: userAccount.fullName,
        phone: userAccount.phone,
        email: userAccount.email,
        role: userAccount.role,
      },
    });
  } catch (err) {
    console.error('[verify-otp] error:', err);
    return NextResponse.json({ success: false, error: 'Verification failed' }, { status: 500 });
  }
}
