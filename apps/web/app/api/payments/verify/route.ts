import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { getSessionUser } from '@/lib/server/auth';
import { verifyRazorpayPaymentSignature } from '@/lib/server/crypto';
import { getStore, issuePassForRegistration, updateStore } from '@/lib/server/store';
import type { EventPass, PaymentTransaction } from '@/lib/types';

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      outcome, // Optional: 'FAILED' | 'CANCELLED' | 'TEST_SUCCESS' (dev test mode only)
    } = body as {
      razorpay_order_id?: string;
      razorpay_payment_id?: string;
      razorpay_signature?: string;
      outcome?: string;
    };

    if (!razorpay_order_id) {
      return NextResponse.json({ success: false, error: 'Order ID is required' }, { status: 400 });
    }

    const store = getStore();
    const order = store.paymentOrders.find((o) => o.gatewayOrderId === razorpay_order_id);
    if (!order || order.userId !== user.userId) {
      return NextResponse.json({ success: false, error: 'Payment order not found' }, { status: 404 });
    }

    // Handle explicit failed or cancelled outcomes
    if (outcome === 'FAILED' || outcome === 'CANCELLED') {
      const now = new Date().toISOString();
      updateStore((data) => {
        const targetOrder = data.paymentOrders.find((o) => o.id === order.id);
        const reg = data.registrations.find((r) => r.id === order.registrationId);
        if (targetOrder && targetOrder.status !== 'PAID') {
          targetOrder.status = outcome;
          targetOrder.updatedAt = now;
        }
        if (reg && reg.paymentStatus !== 'PAID') {
          reg.paymentStatus = outcome;
          reg.updatedAt = now;
        }
        if (reg) {
          data.payments.push({
            id: crypto.randomUUID(),
            paymentOrderId: order.id,
            registrationId: reg.id,
            registrationCode: reg.registrationCode,
            userId: user.userId,
            participantName: reg.fullName,
            gateway: 'RAZORPAY',
            gatewayOrderId: order.gatewayOrderId,
            gatewayPaymentId: razorpay_payment_id || null,
            amountPaise: order.amountPaise,
            currency: order.currency,
            status: outcome,
            verifiedVia: 'SIGNATURE',
            failureReason: outcome === 'CANCELLED' ? 'Payment cancelled by user' : 'Payment failed at gateway',
            createdAt: now,
          });
        }
      });

      return NextResponse.json({
        success: false,
        status: outcome,
        message:
          outcome === 'CANCELLED'
            ? 'Your payment was cancelled. You can resume your registration from your dashboard.'
            : 'Your payment could not be completed. Please check your payment status before trying again.',
      });
    }

    // Idempotency check: already captured
    const existingCaptured = store.payments.find(
      (p) => p.gatewayOrderId === razorpay_order_id && p.status === 'CAPTURED'
    );
    if (existingCaptured) {
      const reg = store.registrations.find((r) => r.id === order.registrationId);
      const pass = store.passes.find((p) => p.registrationId === order.registrationId);
      return NextResponse.json({
        success: true,
        status: 'PAID',
        payment: existingCaptured,
        registration: reg,
        pass,
      });
    }

    const rzpSecret = process.env.RAZORPAY_KEY_SECRET;
    let verified = false;

    if (rzpSecret && razorpay_payment_id && razorpay_signature) {
      verified = verifyRazorpayPaymentSignature(
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        rzpSecret
      );
    } else if (order.isTestMode && outcome === 'TEST_SUCCESS' && process.env.NODE_ENV !== 'production') {
      // Explicit local development test-mode checkout verification
      verified = true;
    }

    if (!verified) {
      return NextResponse.json(
        {
          success: false,
          status: 'FAILED',
          error: 'Payment signature verification failed. Do not retry without checking payment status.',
        },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const paymentId = razorpay_payment_id || `pay_test_${crypto.randomBytes(6).toString('hex')}`;
    let confirmedTx: PaymentTransaction | null = null;
    let confirmedReg: any = null;
    let issuedPass: EventPass | null = null;

    updateStore((data) => {
      const targetOrder = data.paymentOrders.find((o) => o.id === order.id);
      const reg = data.registrations.find((r) => r.id === order.registrationId);
      if (!targetOrder || !reg) return;

      targetOrder.status = 'PAID';
      targetOrder.updatedAt = now;

      reg.paymentStatus = 'PAID';
      reg.status = 'CONFIRMED';
      reg.updatedAt = now;
      confirmedReg = reg;

      const tx: PaymentTransaction = {
        id: crypto.randomUUID(),
        paymentOrderId: order.id,
        registrationId: reg.id,
        registrationCode: reg.registrationCode,
        userId: user.userId,
        participantName: reg.fullName,
        gateway: 'RAZORPAY',
        gatewayOrderId: order.gatewayOrderId,
        gatewayPaymentId: paymentId,
        amountPaise: order.amountPaise,
        currency: order.currency,
        method: order.isTestMode ? 'test_upi' : 'razorpay',
        status: 'CAPTURED',
        verifiedVia: 'SIGNATURE',
        paidAt: now,
        createdAt: now,
      };
      data.payments.push(tx);
      confirmedTx = tx;

      // Issue digital QR pass only after payment confirmation
      issuedPass = issuePassForRegistration(data, reg);
    });

    return NextResponse.json({
      success: true,
      status: 'PAID',
      isTestMode: order.isTestMode,
      message: 'Payment received! Your ₹100 registration fee has been successfully paid.',
      payment: confirmedTx,
      registration: confirmedReg,
      pass: issuedPass,
    });
  } catch (err) {
    console.error('[payments verify] error:', err);
    return NextResponse.json({ success: false, error: 'Payment verification error' }, { status: 500 });
  }
}
