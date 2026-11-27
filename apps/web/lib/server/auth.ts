import { cookies } from 'next/headers';
import { signSessionToken, verifySessionToken, SessionPayload } from './crypto';
import type { AdminRole } from '../types';

export const SESSION_COOKIE_NAME = 'thezar_session';

const ADMIN_ROLES: AdminRole[] = [
  'SUPER_ADMIN',
  'EVENT_MANAGER',
  'FINANCE_MANAGER',
  'REGISTRATION_STAFF',
  'CHECKIN_STAFF',
];

export async function getSessionUser(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function setSessionCookie(user: {
  userId: string;
  fullName: string;
  phone: string;
  email: string;
  role: string;
}): Promise<void> {
  const token = signSessionToken(user);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export function isAdminRole(role: string | undefined | null): role is AdminRole {
  if (!role) return false;
  return ADMIN_ROLES.includes(role as AdminRole);
}
