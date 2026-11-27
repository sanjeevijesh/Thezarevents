import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { getSessionUser, isAdminRole } from '@/lib/server/auth';
import { appendAuditLog, getStore, updateStore } from '@/lib/server/store';

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user || !isAdminRole(user.role)) {
    return NextResponse.json({ success: false, error: 'Authorized event staff required' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { passToken, registrationCode, checkIn = true } = body as {
      passToken?: string;
      registrationCode?: string;
      checkIn?: boolean;
    };

    if (!passToken && !registrationCode) {
      return NextResponse.json(
        { success: false, status: 'INVALID_PASS', message: 'Invalid Pass: Provide QR token or Registration ID.' },
        { status: 400 }
      );
    }

    const store = getStore();
    const pass = passToken
      ? store.passes.find((p) => p.passToken === passToken.trim())
      : store.passes.find(
          (p) => p.registrationCode.toUpperCase() === registrationCode!.trim().toUpperCase()
        );

    const registration = pass
      ? store.registrations.find((r) => r.id === pass.registrationId)
      : registrationCode
      ? store.registrations.find(
          (r) => r.registrationCode.toUpperCase() === registrationCode.trim().toUpperCase()
        )
      : undefined;

    if (!registration) {
      return NextResponse.json({
        success: false,
        status: 'INVALID_PASS',
        message: 'Invalid Pass',
      });
    }

    if (registration.paymentStatus !== 'PAID') {
      return NextResponse.json({
        success: false,
        status: 'PAYMENT_PENDING',
        message: 'Payment Pending',
        registration: {
          registrationCode: registration.registrationCode,
          fullName: registration.fullName,
          categoryName: registration.categoryName,
        },
      });
    }

    if (registration.status !== 'CONFIRMED') {
      return NextResponse.json({
        success: false,
        status: 'REGISTRATION_NOT_CONFIRMED',
        message: 'Registration Not Confirmed',
        registration: {
          registrationCode: registration.registrationCode,
          fullName: registration.fullName,
          categoryName: registration.categoryName,
        },
      });
    }

    if (!pass || pass.status === 'REVOKED') {
      return NextResponse.json({
        success: false,
        status: 'INVALID_PASS',
        message: 'Invalid Pass',
      });
    }

    const existingAttendance = store.attendance.find((a) => a.registrationId === registration.id);
    if (existingAttendance) {
      return NextResponse.json({
        success: false,
        status: 'ALREADY_CHECKED_IN',
        message: 'Already Checked In',
        checkedInAt: existingAttendance.checkedInAt,
        registration: {
          registrationCode: registration.registrationCode,
          fullName: registration.fullName,
          categoryName: registration.categoryName,
        },
      });
    }

    if (checkIn) {
      const now = new Date().toISOString();
      updateStore((data) => {
        data.attendance.push({
          id: crypto.randomUUID(),
          eventId: registration.eventId,
          registrationId: registration.id,
          registrationCode: registration.registrationCode,
          participantName: registration.fullName,
          categoryName: registration.categoryName,
          passId: pass.id,
          checkedInBy: user.userId,
          checkInMethod: passToken ? 'QR_SCAN' : 'MANUAL_ID',
          checkedInAt: now,
        });

        appendAuditLog(data, {
          actorId: user.userId,
          actorRole: user.role,
          action: 'PARTICIPANT_CHECK_IN',
          entityType: 'ATTENDANCE',
          entityId: registration.registrationCode,
          details: { method: passToken ? 'QR_SCAN' : 'MANUAL_ID' },
        });
      });
    }

    return NextResponse.json({
      success: true,
      status: 'VALID_REGISTRATION',
      message: 'Valid Registration',
      registration: {
        registrationCode: registration.registrationCode,
        fullName: registration.fullName,
        categoryName: registration.categoryName,
        district: registration.district,
        cakeName: registration.cakeName,
      },
    });
  } catch (err) {
    console.error('[passes verify] error:', err);
    return NextResponse.json({ success: false, error: 'Verification error' }, { status: 500 });
  }
}
