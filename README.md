# Field Day 2026 — Live Scoring

A live scoring web app for Field Day 2026 (Danehy Park, Cambridge MA · July 18, 2026).
Four teams, 14 events, scores entered from a phone and streamed to a public scoreboard.

- **`/live`** — public jumbotron scoreboard. Standings + per-event results + awards, updating
  in real time. This is the link to share with everyone.
- **`/admin`** — passcode-gated scorekeeper. Format-aware entry sheets, master seed control,
  awards. (`/` redirects here.)
- **`/directions`** — public rules / how-to-play reference for all 14 games.

## Stack

Next.js (App Router) + TypeScript · Tailwind CSS · Supabase (Postgres + Realtime) · pnpm.
Design: Anton (numbers) + Bebas Neue (names) + Inter (UI), team colors as the palette.

## Scoring

Every scored event awards **3 / 2 / 1 / 0** for 1st–4th (11 scored events → 33 max per team).
Events declare a `format` and the entry UI adapts:

- **bracket** — one master 1–4 seed order (Semi A = Seed 1 v 4, Semi B = Seed 2 v 3);
  winners play the final, losers the 3rd-place game.
- **all_play** — tap the four teams into finish order; ties supported (tie for 1st → 3,3,1,0).

The pure scoring engine lives in `src/lib/scoring/` and is unit-tested (`pnpm test`). It is
called identically on the write path and in the entry preview, so `/live` can never disagree
with what the scorekeeper saw.

## Local development

```bash
pnpm install
cp .env.example .env.local   # fill in the two NEXT_PUBLIC_* values (optional — see below)
pnpm dev                     # http://localhost:3000
pnpm test                    # scoring engine + config invariants
pnpm build
```

## Configuration

The app runs on the **anon key alone** — there is no secret key. The Supabase URL and anon key
are public by design (protected by RLS + passcode-gated RPCs) and are committed as fallbacks in
`src/lib/supabase/config.ts`, so the app works with zero env config. Override per environment:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/publishable key |

**The scorekeeper passcode is stored in the database, not an env var** — table
`public.app_config`, key `scorekeeper_passcode` (default `fieldday2026`). Change it with:

```sql
update public.app_config set value = '<new-passcode>' where key = 'scorekeeper_passcode';
```

## Database

Schema, RLS, realtime, and the passcode-gated RPCs are in `supabase/migrations/0001_init.sql`;
seed rows (passcode, seed order, empty awards) in `supabase/seed.sql`. Writes only ever happen
through the `fd_*` `security definer` functions, which validate the passcode in-DB; anon can
read the three public tables but never write directly.

## Deploy (Vercel)

1. Import this repo in Vercel — it auto-detects Next.js.
2. Env vars are optional (the public values are baked in); set the two `NEXT_PUBLIC_*` vars to
   target a different Supabase project.
3. Share the deployed **`/live`** URL with attendees; scorekeepers use **`/admin`** + passcode.
