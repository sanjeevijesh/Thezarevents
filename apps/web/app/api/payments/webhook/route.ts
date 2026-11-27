import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { verifyRazorpayWebhookSignature } from '@/lib/server/crypto';
import { getStore, issuePassForRegistration, updateStore } from '@/lib/server/store';

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get('x-razorpay-signature');
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!webhookSecret) {
      return NextResponse.json(
        { success: false, error: 'Webhook secret not configured' },
        { status: 503 }
      );
    }

    if (!signature || !verifyRazorpayWebhookSignature(rawBody, signature, webhookSecret)) {
      return NextResponse.json(
        { success: false, error: 'Invalid webhook signature' },
        { status: 400 }
      );
    }

    const payload = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        payment?: {
          entity?: {
            id: string;
            order_id: string;
            amount: number;
            method?: string;
            error_description?: string;
          };
        };
      };
    };

    const eventType = payload.event;
    const paymentEntity = payload.payload?.payment?.entity;
    if (!paymentEntity?.order_id) {
      return NextResponse.json({ received: true });
    }

    const store = getStore();
    const order = store.paymentOrders.find((o) => o.gatewayOrderId === paymentEntity.order_id);
    if (!order) {
      return NextResponse.json({ received: true, note: 'Order not found locally' });
    }

    const now = new Date().toISOString();

    if (eventType === 'payment.captured') {
      updateStore((data) => {
        const alreadyCaptured = data.payments.find(
          (p) => p.gatewayPaymentId === paymentEntity.id && p.status === 'CAPTURED'
        );
        if (alreadyCaptured) return;

        const targetOrder = data.paymentOrders.find((o) => o.id === order.id);
        const reg = data.registrations.find((r) => r.id === order.registrationId);
        if (!targetOrder || !reg) return;

        // Verify exact fee amount
        if (paymentEntity.amount !== order.amountPaise) return;

        targetOrder.status = 'PAID';
        targetOrder.updatedAt = now;
        reg.paymentStatus = 'PAID';
        reg.status = 'CONFIRMED';
        reg.updatedAt = now;

        data.payments.push({
          id: crypto.randomUUID(),
          paymentOrderId: order.id,
          registrationId: reg.id,
          registrationCode: reg.registrationCode,
          userId: reg.userId,
          participantName: reg.fullName,
          gateway: 'RAZORPAY',
          gatewayOrderId: order.gatewayOrderId,
          gatewayPaymentId: paymentEntity.id,
          amountPaise: paymentEntity.amount,
          currency: order.currency,
          method: paymentEntity.method || 'razorpay',
          status: 'CAPTURED',
          verifiedVia: 'WEBHOOK',
          paidAt: now,
          createdAt: now,
        });

        issuePassForRegistration(data, reg);
      });
    } else if (eventType === 'payment.failed') {
      updateStore((data) => {
        const targetOrder = data.paymentOrders.find((o) => o.id === order.id);
        const reg = data.registrations.find((r) => r.id === order.registrationId);
        if (targetOrder && targetOrder.status !== 'PAID') {
          targetOrder.status = 'FAILED';
          targetOrder.updatedAt = now;
        }
        if (reg && reg.paymentStatus !== 'PAID') {
          reg.paymentStatus = 'FAILED';
          reg.updatedAt = now;
        }
        if (reg) {
          data.payments.push({
            id: crypto.randomUUID(),
            paymentOrderId: order.id,
            registrationId: reg.id,
            registrationCode: reg.registrationCode,
            userId: reg.userId,
            participantName: reg.fullName,
            gateway: 'RAZORPAY',
            gatewayOrderId: order.gatewayOrderId,
            gatewayPaymentId: paymentEntity.id,
            amountPaise: order.amountPaise,
            currency: order.currency,
            method: paymentEntity.method || 'razorpay',
            status: 'FAILED',
            verifiedVia: 'WEBHOOK',
            failureReason: paymentEntity.error_description || 'Payment failed',
            createdAt: now,
          });
        }
      });
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error('[payments webhook] error:', err);
    return NextResponse.json({ success: false, error: 'Webhook processing error' }, { status: 500 });
  }
}
