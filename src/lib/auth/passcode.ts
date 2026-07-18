import 'server-only';
import { cookies } from 'next/headers';
import { rpcClient } from '@/lib/supabase/rpc';

const COOKIE = 'fd_pass';
const MAX_AGE = 60 * 60 * 12; // 12h — covers event day

async function verify(passcode: string): Promise<boolean> {
  if (!passcode) return false;
  const { data, error } = await rpcClient().rpc('fd_verify_passcode', { p: passcode });
  return !error && data === true;
}

/** Validate against the DB passcode and, if good, set the session cookie. */
export async function verifyAndSetSession(input: string): Promise<boolean> {
  const ok = await verify(input);
  if (ok) {
    (await cookies()).set(COOKIE, input, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: MAX_AGE,
    });
  }
  return ok;
}

/** The passcode from the session cookie (raw), or null. */
export async function getSessionPasscode(): Promise<string | null> {
  return (await cookies()).get(COOKIE)?.value ?? null;
}

/** True iff the session cookie holds a currently-valid passcode. */
export async function isAuthed(): Promise<boolean> {
  const p = await getSessionPasscode();
  return p ? verify(p) : false;
}

export async function clearSession(): Promise<void> {
  (await cookies()).delete(COOKIE);
}
