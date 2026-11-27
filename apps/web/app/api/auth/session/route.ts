import { NextResponse } from 'next/server';
import { clearSessionCookie, getSessionUser } from '@/lib/server/auth';

export async function GET() {
  const user = await getSessionUser();
  return NextResponse.json({ authenticated: Boolean(user), user });
}

export async function DELETE() {
  await clearSessionCookie();
  return NextResponse.json({ success: true });
}
