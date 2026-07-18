import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './config';

/**
 * Cookieless anon client used only inside server actions to call the
 * passcode-gated `fd_*` RPCs. The RPCs (security definer) validate the passcode
 * argument in-DB, so anon is sufficient and no secret key is required.
 */
export function rpcClient() {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false },
  });
}
