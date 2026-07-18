'use client';

import { useScoreboard, type ScoreboardInitial } from '@/hooks/useScoreboard';
import { deriveStandings, firstsByTeam } from '@/lib/standings';
import { SCORED_EVENTS } from '@/lib/config/events';
import { ALL_TEAMS } from '@/lib/scoring/types';
import LiveHeader from '@/components/live/LiveHeader';
import StandingsHero from '@/components/live/StandingsHero';
import EventResultsList from '@/components/live/EventResultsList';
import AwardsReveal from '@/components/live/AwardsReveal';
import LiveNav from '@/components/live/LiveNav';

export default function LiveClient({ initial }: { initial: ScoreboardInitial }) {
  const { results, awards, flashEventId } = useScoreboard(initial);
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
    <main id="top" className="mx-auto min-h-screen max-w-2xl pb-24">
      <LiveHeader completed={completed} current={current} />
      <StandingsHero standings={standings} firsts={firsts} />
      <EventResultsList results={results} flashEventId={flashEventId} />
      <AwardsReveal awards={awards} />
      <LiveNav />
    </main>
  );
}
