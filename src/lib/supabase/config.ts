/**
 * Supabase connection values.
 *
 * Both are PUBLIC by design: the anon key ships in the browser bundle for the
 * realtime scoreboard, and every write is gated by RLS + passcode-validated
 * `security definer` RPCs. They are committed as fallbacks so the app deploys
 * zero-config; set NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY in
 * the host environment to point at a different project.
 *
 * The real secret — the scorekeeper passcode — lives only in the database
 * (public.app_config) and never appears here.
 */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://urcmxbuycwyhmavpipqa.supabase.co';

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVyY214YnV5Y3d5aG1hdnBpcHFhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzMzA2MjgsImV4cCI6MjA5OTkwNjYyOH0.v5cxeApQ0_8omeaN5orSIFeKv5MyGMn1Lj7zVo-7LNA';
