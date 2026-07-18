'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useScoreboard, type ScoreboardInitial } from '@/hooks/useScoreboard';
import { deriveStandings } from '@/lib/standings';
import { eventById } from '@/lib/config/events';
import { TEAM_ORDER } from '@/lib/config/teams';
import type { TeamKey } from '@/lib/scoring/types';
import MiniStandings from '@/components/admin/MiniStandings';
import EventList from '@/components/admin/EventList';
import SeedControl from '@/components/admin/SeedControl';
import EntrySheet from '@/components/admin/EntrySheet';
import AwardsForm from '@/components/admin/AwardsForm';
import { logout } from './actions';

export default function AdminClient({ initial }: { initial: ScoreboardInitial }) {
  const { results, awards, settings } = useScoreboard(initial);
  const [openEventId, setOpenEventId] = useState<string | null>(null);
  const [, startLogout] = useTransition();
  const router = useRouter();

  const standings = deriveStandings([...results.values()].map((r) => r.points ?? {}));
  const seedOrder = ((settings.get('seed_order')?.value as TeamKey[]) ?? [
    ...TEAM_ORDER,
  ]) as TeamKey[];
  const openEvent = openEventId ? eventById(openEventId) : null;

  return (
    <main className="mx-auto max-w-2xl pb-20">
      <header className="sticky top-0 z-10 border-b border-field-line bg-field-ink/95 px-3 py-3 backdrop-blur">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-display text-lg font-black uppercase tracking-tight">
            Scorekeeper
          </span>
          <span className="flex items-center gap-3 text-xs font-semibold">
            <a href="/live" target="_blank" className="text-white/60 underline">
              Live ↗
            </a>
            <button
              onClick={() =>
                startLogout(async () => {
                  await logout();
                  router.refresh();
                })
              }
              className="text-white/60 underline"
            >
              Log out
            </button>
          </span>
        </div>
        <MiniStandings standings={standings} />
      </header>

      <SeedControl seedOrder={seedOrder} />
      <EventList results={results} onOpen={setOpenEventId} />
      <AwardsForm awards={awards} />

      {openEvent && (
        <EntrySheet
          event={openEvent}
          row={results.get(openEvent.id) ?? null}
          seedOrder={seedOrder}
          onClose={() => setOpenEventId(null)}
        />
      )}
    </main>
  );
}
