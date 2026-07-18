'use server';

import { revalidatePath } from 'next/cache';
import {
  clearSession,
  getSessionPasscode,
  verifyAndSetSession,
} from '@/lib/auth/passcode';
import { rpcClient } from '@/lib/supabase/rpc';
import { eventById } from '@/lib/config/events';
import { scoreEvent } from '@/lib/scoring';
import type { AllPlayResults, BracketResults } from '@/lib/scoring/types';

export async function login(passcode: string): Promise<{ ok: boolean }> {
  return { ok: await verifyAndSetSession(passcode) };
}

export async function logout(): Promise<{ ok: boolean }> {
  await clearSession();
  return { ok: true };
}

async function requirePasscode(): Promise<string> {
  const p = await getSessionPasscode();
  if (!p) throw new Error('unauthorized');
  return p;
}

export async function saveEventResult(
  eventId: string,
  results: AllPlayResults | BracketResults,
) {
  const p = await requirePasscode();
  const ev = eventById(eventId);
  if (!ev || !ev.scored || ev.format === 'unscored') {
    throw new Error('unknown or unscored event');
  }
  const { points } = scoreEvent(ev.format, results);
  const { error } = await rpcClient().rpc('fd_save_event_result', {
    p,
    p_event_id: eventId,
    p_format: ev.format,
    p_results: results,
    p_points: points,
  });
  if (error) throw new Error(error.message);
  revalidatePath('/live');
  return { ok: true, points };
}

export async function clearEventResult(eventId: string) {
  const p = await requirePasscode();
  const { error } = await rpcClient().rpc('fd_clear_event_result', {
    p,
    p_event_id: eventId,
  });
  if (error) throw new Error(error.message);
  revalidatePath('/live');
  return { ok: true };
}

export async function saveAward(awardId: string, winner: string) {
  const p = await requirePasscode();
  const { error } = await rpcClient().rpc('fd_save_award', {
    p,
    p_award_id: awardId,
    p_winner: winner,
  });
  if (error) throw new Error(error.message);
  revalidatePath('/live');
  return { ok: true };
}

export async function saveSeedOrder(order: string[]) {
  const p = await requirePasscode();
  const { error } = await rpcClient().rpc('fd_save_setting', {
    p,
    p_key: 'seed_order',
    p_value: order,
  });
  if (error) throw new Error(error.message);
  revalidatePath('/live');
  return { ok: true };
}
