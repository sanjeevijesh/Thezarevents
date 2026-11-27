import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { getSessionUser } from '@/lib/server/auth';
import { getStore, updateStore } from '@/lib/server/store';
import { CAKE_THIRUVILA_CONFIG } from '@/lib/brand';
import type { PaymentOrder } from '@/lib/types';

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { registrationId } = body as { registrationId?: string };

    const store = getStore();
    const registration =
      (registrationId ? store.registrations.find((r) => r.id === registrationId) : null) ||
      store.registrations.find((r) => r.userId === user.userId);

    if (!registration || registration.userId !== user.userId) {
      return NextResponse.json({ success: false, error: 'Registration record not found' }, { status: 404 });
    }

    if (registration.paymentStatus === 'PAID' && registration.status === 'CONFIRMED') {
      return NextResponse.json(
        { success: false, error: 'Registration fee is already paid and confirmed.' },
        { status: 409 }
      );
    }

    // Server-side fee enforcement: never trust client amount
    const amountPaise = CAKE_THIRUVILA_CONFIG.feePaise;
    const currency = CAKE_THIRUVILA_CONFIG.currency;
    const receiptNumber = `RCPT-${registration.registrationCode}-${Date.now().toString().slice(-6)}`;

    const rzpKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;
    const rzpKeySecret = process.env.RAZORPAY_KEY_SECRET;
    const hasRazorpayCreds = Boolean(rzpKeyId && rzpKeySecret);

    let gatewayOrderId = `order_test_${crypto.randomBytes(8).toString('hex')}`;
    let isTestMode = true;

    if (hasRazorpayCreds) {
      const authHeader = Buffer.from(`${rzpKeyId}:${rzpKeySecret}`).toString('base64');
      const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${authHeader}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency,
          receipt: receiptNumber,
          notes: {
            registration_id: registration.id,
            registration_code: registration.registrationCode,
            event: 'Cake Thiruvila',
          },
        }),
      });

      if (!rzpRes.ok) {
        const errBody = await rzpRes.text();
        console.error('[Razorpay Create Order] error:', errBody);
        return NextResponse.json(
          { success: false, error: 'Unable to initialize payment gateway order. Please try again.' },
          { status: 502 }
        );
      }

      const rzpData = (await rzpRes.json()) as { id: string };
      gatewayOrderId = rzpData.id;
      isTestMode = rzpKeyId!.startsWith('rzp_test_');
    } else if (process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        {
          success: false,
          error: 'Payment gateway credentials are not configured for production.',
        },
        { status: 503 }
      );
    }

    const now = new Date().toISOString();
    const order: PaymentOrder = {
      id: crypto.randomUUID(),
      registrationId: registration.id,
      userId: user.userId,
      gateway: 'RAZORPAY',
      gatewayOrderId,
      amountPaise,
      currency,
      receiptNumber,
      status: 'CREATED',
      isTestMode,
      createdAt: now,
      updatedAt: now,
    };

    updateStore((data) => {
      data.paymentOrders.push(order);
      const reg = data.registrations.find((r) => r.id === registration.id);
      if (reg && reg.paymentStatus !== 'PAID') {
        reg.paymentStatus = 'PENDING';
        reg.status = 'PENDING_PAYMENT';
        reg.updatedAt = now;
      }
    });

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        gatewayOrderId: order.gatewayOrderId,
        amountPaise: order.amountPaise,
        currency: order.currency,
        receiptNumber: order.receiptNumber,
        isTestMode: order.isTestMode,
        gatewayConfigured: hasRazorpayCreds,
        keyId: hasRazorpayCreds ? rzpKeyId : null,
      },
      prefill: {
        name: registration.fullName,
        email: registration.email,
        contact: `+91${registration.phone}`,
      },
    });
  } catch (err) {
    console.error('[create-order] error:', err);
    return NextResponse.json({ success: false, error: 'Order creation failed' }, { status: 500 });
  }
}
