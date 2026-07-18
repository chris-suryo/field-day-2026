import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './config';

/**
 * RSC read client (anon key + cookies) for server-side initial fetches on
 * /live and /admin. Read-only — cookie writes are a no-op here.
 */
export async function createReadClient() {
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: () => {},
    },
  });
}
