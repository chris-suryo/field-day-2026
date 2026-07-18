'use client';

import { useScoreboard, type ScoreboardInitial } from '@/hooks/useScoreboard';
import { deriveStandings, firstsByTeam } from '@/lib/standings';
import { SCORED_EVENTS } from '@/lib/config/events';
import { ALL_TEAMS } from '@/lib/scoring/types';
import LiveHeader from '@/components/live/LiveHeader';
import StandingsHero from '@/components/live/StandingsHero';

/**
 * Spectator view: one full-screen, no-scroll live scoreboard. Just the
 * standings — per-event results and awards are captain-only (in /admin).
 */
export default function LiveClient({ initial }: { initial: ScoreboardInitial }) {
  const { results } = useScoreboard(initial);
  const pointsMaps = [...results.values()].map((r) => r.points ?? {});
  const standings = deriveStandings(pointsMaps);
  const firsts = firstsByTeam(pointsMaps);

  const statuses = SCORED_EVENTS.map((ev) => {
    const row = results.get(ev.id);
    const complete = row ? Object.keys(row.points ?? {}).length === ALL_TEAMS.length : false;
    return { ev, started: !!row, complete };
  });
  const completed = statuses.filter((s) => s.complete).length;
  const cur = statuses.find((s) => s.started && !s.complete) ?? statuses.find((s) => !s.started);
  const current = cur ? { label: cur.ev.label, phase: cur.started ? 'In progress' : 'Up next' } : null;

  return (
    <main className="mx-auto flex h-[100dvh] max-w-2xl flex-col overflow-hidden">
      <LiveHeader completed={completed} current={current} />
      <StandingsHero standings={standings} firsts={firsts} />
      <footer className="shrink-0 border-t border-cream/10 bg-field-footer">
        <a
          href="/directions"
          className="block py-3 text-center text-[11px] font-extrabold uppercase tracking-[0.16em] text-team-yellow"
        >
          Rules ›
        </a>
      </footer>
    </main>
  );
}
