import { SCORED_EVENTS } from '@/lib/config/events';
import { rankEventPoints } from '@/lib/standings';
import { TEAMS } from '@/lib/config/teams';
import { ALL_TEAMS } from '@/lib/scoring/types';
import type { EventResultRow } from '@/types/db';

export default function EventResultsList({
  results,
  flashEventId,
}: {
  results: Map<string, EventResultRow>;
  flashEventId: string | null;
}) {
  return (
    <section id="results" className="scroll-mt-16 px-3 py-6">
      <h2 className="mb-3 font-name text-2xl uppercase tracking-wide">Results</h2>
      <div className="space-y-1.5">
        {SCORED_EVENTS.map((ev) => {
          const row = results.get(ev.id);
          const placements = row ? rankEventPoints(row.points ?? {}) : [];
          const complete = placements.length === ALL_TEAMS.length;
          const flashing = flashEventId === ev.id;
          return (
            <details
              key={ev.id}
              className={`overflow-hidden rounded-xl border border-field-line bg-field-panel ${
                flashing ? 'ring-2 ring-cream/70' : ''
              }`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3">
                <span className="font-bold">{ev.label}</span>
                {row ? (
                  <span
                    className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest ${
                      complete ? 'bg-cream/15' : 'bg-cream/10 text-cream/70'
                    }`}
                  >
                    {complete ? 'Final' : 'Live'}
                  </span>
                ) : (
                  <span className="shrink-0 text-xs text-cream/35">Upcoming</span>
                )}
              </summary>
              {row && (
                <ol className="space-y-1 px-4 pb-3">
                  {placements.map((p) => {
                    const t = TEAMS[p.team];
                    return (
                      <li key={p.team} className="flex items-center gap-3 text-sm">
                        <span className="font-num tabular w-5 text-cream/50">{p.place}</span>
                        <span
                          className="h-3 w-3 rounded-sm"
                          style={{ backgroundColor: t.color }}
                        />
                        <span className="flex-1 truncate">
                          {t.name} <span className="text-cream/45">· {t.element}</span>
                        </span>
                        <span className="font-num tabular text-lg">{p.points}</span>
                      </li>
                    );
                  })}
                </ol>
              )}
            </details>
          );
        })}
      </div>
    </section>
  );
}
