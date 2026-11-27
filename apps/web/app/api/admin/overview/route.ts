import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { getSessionUser, isAdminRole } from '@/lib/server/auth';
import { appendAuditLog, getStore, updateStore } from '@/lib/server/store';

export async function GET(req: NextRequest) {
  const user = await getSessionUser();
  if (!user || !isAdminRole(user.role)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  const store = getStore();
  const exportType = req.nextUrl.searchParams.get('export');

  if (exportType === 'registrations') {
    const header = 'Registration ID,Name,Phone,Email,District,City,Category,Status,Payment Status,Fee (INR),Created At\n';
    const rows = store.registrations
      .map((r) =>
        [
          r.registrationCode,
          `"${r.fullName.replace(/"/g, '""')}"`,
          r.phone,
          r.email,
          `"${r.district}"`,
          `"${r.city}"`,
          `"${r.categoryName || ''}"`,
          r.status,
          r.paymentStatus,
          (r.feePaise / 100).toFixed(2),
          r.createdAt,
        ].join(',')
      )
      .join('\n');
    return new NextResponse(header + rows, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="cake-thiruvila-registrations.csv"',
      },
    });
  }

  if (exportType === 'payments') {
    const header = 'Transaction ID,Order ID,Registration ID,Participant,Amount (INR),Status,Verified Via,Paid At\n';
    const rows = store.payments
      .map((p) =>
        [
          p.gatewayPaymentId || p.id,
          p.gatewayOrderId,
          p.registrationCode,
          `"${p.participantName.replace(/"/g, '""')}"`,
          (p.amountPaise / 100).toFixed(2),
          p.status,
          p.verifiedVia || '',
          p.paidAt || p.createdAt,
        ].join(',')
      )
      .join('\n');
    return new NextResponse(header + rows, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="cake-thiruvila-payments.csv"',
      },
    });
  }

  const totalRegistrations = store.registrations.length;
  const confirmedParticipants = store.registrations.filter((r) => r.status === 'CONFIRMED').length;
  const pendingRegistrations = store.registrations.filter(
    (r) => r.status === 'DRAFT' || r.status === 'PENDING_PAYMENT'
  ).length;
  const successfulPayments = store.payments.filter((p) => p.status === 'CAPTURED');
  const failedPayments = store.payments.filter((p) => p.status === 'FAILED').length;
  const pendingPayments = store.registrations.filter((r) => r.paymentStatus === 'PENDING').length;
  const grossRevenuePaise = successfulPayments.reduce((acc, p) => acc + p.amountPaise, 0);
  const refundTotalPaise = store.payments
    .filter((p) => p.status === 'REFUNDED')
    .reduce((acc, p) => acc + p.amountPaise, 0);

  const byCategory = store.categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    count: store.registrations.filter((r) => r.categoryId === cat.id).length,
  }));

  return NextResponse.json({
    success: true,
    stats: {
      totalRegistrations,
      confirmedParticipants,
      pendingRegistrations,
      successfulPayments: successfulPayments.length,
      failedPayments,
      pendingPayments,
      grossRevenuePaise,
      refundTotalPaise,
      attendanceCount: store.attendance.length,
    },
    byCategory,
    registrations: store.registrations,
    payments: store.payments,
    attendance: store.attendance,
    announcements: store.announcements,
    categories: store.categories,
    schedules: store.schedules,
    gallery: store.gallery,
    enquiries: store.enquiries,
    auditLogs: store.auditLogs.slice(0, 50),
    events: store.events,
  });
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user || !isAdminRole(user.role)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { action, payload } = body as { action: string; payload: any };

    updateStore((data) => {
      if (action === 'CREATE_ANNOUNCEMENT') {
        const now = new Date().toISOString();
        data.announcements.unshift({
          id: crypto.randomUUID(),
          eventId: payload.eventId || data.events[0]?.id,
          title: payload.title,
          message: payload.message,
          status: payload.status || 'PUBLISHED',
          isPinned: Boolean(payload.isPinned),
          publishedAt: payload.status === 'PUBLISHED' ? now : null,
          createdAt: now,
        });
      } else if (action === 'TOGGLE_CATEGORY') {
        const cat = data.categories.find((c) => c.id === payload.categoryId);
        if (cat) {
          if (payload.isPublished !== undefined) cat.isPublished = Boolean(payload.isPublished);
          if (payload.registrationOpen !== undefined) cat.registrationOpen = Boolean(payload.registrationOpen);
        }
      } else if (action === 'UPDATE_ELIGIBILITY') {
        const reg = data.registrations.find((r) => r.id === payload.registrationId);
        if (reg && payload.eligibilityStatus) {
          reg.eligibilityStatus = payload.eligibilityStatus;
          reg.updatedAt = new Date().toISOString();
        }
      } else if (action === 'ADD_GALLERY_IMAGE') {
        data.gallery.push({
          id: crypto.randomUUID(),
          eventId: data.events[0]?.id,
          title: payload.title,
          caption: payload.caption || '',
          category: payload.category || 'Cake Creations',
          imageUrl: payload.imageUrl,
          isPromotional: Boolean(payload.isPromotional),
          isPublished: true,
          displayOrder: data.gallery.length + 1,
        });
      }

      appendAuditLog(data, {
        actorId: user.userId,
        actorRole: user.role,
        action,
        entityType: 'ADMIN_ACTION',
        entityId: payload?.id || payload?.categoryId || payload?.registrationId || null,
        details: payload || {},
      });
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[admin overview POST] error:', err);
    return NextResponse.json({ success: false, error: 'Admin action failed' }, { status: 500 });
  }
}
