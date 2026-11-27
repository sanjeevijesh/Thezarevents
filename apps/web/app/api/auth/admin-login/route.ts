import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { z } from 'zod';
import { setSessionCookie } from '@/lib/server/auth';
import { updateStore, appendAuditLog } from '@/lib/server/store';
import type { AdminRole } from '@/lib/types';

const adminLoginSchema = z.object({
  email: z.string().email(),
  accessKey: z.string().min(6),
  role: z
    .enum(['SUPER_ADMIN', 'EVENT_MANAGER', 'FINANCE_MANAGER', 'REGISTRATION_STAFF', 'CHECKIN_STAFF'])
    .optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = adminLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Valid admin email and access key are required.' },
        { status: 400 }
      );
    }

    const configuredKey = process.env.ADMIN_ACCESS_KEY;
    if (!configuredKey) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Admin authentication is not provisioned yet. Set ADMIN_ACCESS_KEY in your server environment variables.',
        },
        { status: 503 }
      );
    }

    const expectedBuf = Buffer.from(configuredKey);
    const providedBuf = Buffer.from(parsed.data.accessKey);
    if (expectedBuf.length !== providedBuf.length || !crypto.timingSafeEqual(expectedBuf, providedBuf)) {
      return NextResponse.json(
        { success: false, error: 'Invalid administrative credentials.' },
        { status: 401 }
      );
    }

    const role: AdminRole = parsed.data.role || 'SUPER_ADMIN';
    const adminId = `admin-${crypto.createHash('sha256').update(parsed.data.email).digest('hex').slice(0, 12)}`;

    await setSessionCookie({
      userId: adminId,
      fullName: parsed.data.email.split('@')[0] || 'THEZAR Admin',
      phone: '',
      email: parsed.data.email,
      role,
    });

    updateStore((data) => {
      appendAuditLog(data, {
        actorId: adminId,
        actorRole: role,
        action: 'ADMIN_LOGIN',
        entityType: 'AUTH',
        entityId: adminId,
        details: { email: parsed.data.email },
      });
    });

    return NextResponse.json({
      success: true,
      user: {
        userId: adminId,
        fullName: parsed.data.email.split('@')[0] || 'THEZAR Admin',
        email: parsed.data.email,
        role,
      },
    });
  } catch (err) {
    console.error('[admin-login] error:', err);
    return NextResponse.json({ success: false, error: 'Admin login failed' }, { status: 500 });
  }
}
