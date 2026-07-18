-- ============================================================
-- Field Day 2026 — schema, RLS, realtime, passcode-gated writes
-- Applied to Supabase project field-day-2026 (ref urcmxbuycwyhmavpipqa).
-- ============================================================

-- ---------- Tables ----------
create table if not exists public.event_results (
  event_id   text primary key,             -- e.g. "mini_soccer"
  format     text not null,                -- 'bracket' | 'all_play'
  results    jsonb not null default '{}'::jsonb,
  points     jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.awards (
  award_id text primary key,
  winner   text
);

create table if not exists public.settings (
  key   text primary key,
  value jsonb not null default '{}'::jsonb  -- holds seed_order etc.
);

-- Private: holds the scorekeeper passcode. RLS on + no policies => anon can't touch it.
create table if not exists public.app_config (
  key   text primary key,
  value text not null
);

-- ---------- Row Level Security (public read; no direct writes) ----------
alter table public.event_results enable row level security;
alter table public.awards        enable row level security;
alter table public.settings      enable row level security;
alter table public.app_config    enable row level security;

drop policy if exists "public read results" on public.event_results;
create policy "public read results" on public.event_results for select using (true);

drop policy if exists "public read awards" on public.awards;
create policy "public read awards" on public.awards for select using (true);

drop policy if exists "public read settings" on public.settings;
create policy "public read settings" on public.settings for select using (true);

grant select on public.event_results to anon, authenticated;
grant select on public.awards        to anon, authenticated;
grant select on public.settings      to anon, authenticated;
revoke all on public.app_config from anon, authenticated;

-- ---------- Realtime ----------
alter publication supabase_realtime add table public.event_results;
alter publication supabase_realtime add table public.awards;
alter publication supabase_realtime add table public.settings;
alter table public.event_results replica identity full;
alter table public.awards        replica identity full;
alter table public.settings      replica identity full;

-- ---------- Passcode-gated write RPCs (security definer) ----------
create or replace function public.fd_check_passcode(p text)
returns boolean language sql security definer set search_path = '' as $$
  select exists (
    select 1 from public.app_config where key = 'scorekeeper_passcode' and value = p
  );
$$;

create or replace function public.fd_verify_passcode(p text)
returns boolean language sql security definer set search_path = '' as $$
  select public.fd_check_passcode(p);
$$;

create or replace function public.fd_save_event_result(
  p text, p_event_id text, p_format text, p_results jsonb, p_points jsonb
) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.fd_check_passcode(p) then raise exception 'unauthorized'; end if;
  insert into public.event_results (event_id, format, results, points, updated_at)
  values (p_event_id, p_format, coalesce(p_results, '{}'::jsonb), coalesce(p_points, '{}'::jsonb), now())
  on conflict (event_id) do update
    set format = excluded.format, results = excluded.results,
        points = excluded.points, updated_at = now();
end;
$$;

create or replace function public.fd_clear_event_result(p text, p_event_id text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.fd_check_passcode(p) then raise exception 'unauthorized'; end if;
  delete from public.event_results where event_id = p_event_id;
end;
$$;

create or replace function public.fd_save_award(p text, p_award_id text, p_winner text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.fd_check_passcode(p) then raise exception 'unauthorized'; end if;
  insert into public.awards (award_id, winner) values (p_award_id, nullif(p_winner, ''))
  on conflict (award_id) do update set winner = excluded.winner;
end;
$$;

create or replace function public.fd_save_setting(p text, p_key text, p_value jsonb)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.fd_check_passcode(p) then raise exception 'unauthorized'; end if;
  insert into public.settings (key, value) values (p_key, coalesce(p_value, '{}'::jsonb))
  on conflict (key) do update set value = excluded.value;
end;
$$;

-- ---------- Execute grants ----------
revoke all on function public.fd_check_passcode(text) from public, anon, authenticated;

revoke all on function public.fd_verify_passcode(text) from public;
grant  execute on function public.fd_verify_passcode(text) to anon, authenticated;

revoke all on function public.fd_save_event_result(text, text, text, jsonb, jsonb) from public;
grant  execute on function public.fd_save_event_result(text, text, text, jsonb, jsonb) to anon, authenticated;

revoke all on function public.fd_clear_event_result(text, text) from public;
grant  execute on function public.fd_clear_event_result(text, text) to anon, authenticated;

revoke all on function public.fd_save_award(text, text, text) from public;
grant  execute on function public.fd_save_award(text, text, text) to anon, authenticated;

revoke all on function public.fd_save_setting(text, text, jsonb) from public;
grant  execute on function public.fd_save_setting(text, text, jsonb) to anon, authenticated;
