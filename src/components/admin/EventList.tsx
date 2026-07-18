import { EVENTS } from '@/lib/config/events';
import { ALL_TEAMS } from '@/lib/scoring/types';
import type { EventResultRow } from '@/types/db';

function isComplete(row: EventResultRow | undefined): boolean {
  return row ? Object.keys(row.points ?? {}).length === ALL_TEAMS.length : false;
}

export default function EventList({
  results,
  onOpen,
}: {
  results: Map<string, EventResultRow>;
  onOpen: (id: string) => void;
}) {
  return (
    <section className="px-3 py-4">
      <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-white/50">Events</h2>
      <ul className="space-y-1.5">
        {EVENTS.map((ev) => {
          if (!ev.scored) {
            return (
              <li
                key={ev.id}
                className="flex items-center justify-between rounded-lg border border-field-line/50 px-4 py-3 opacity-50"
              >
                <span className="font-semibold">
                  <span className="tabular mr-1 text-white/40">{ev.order}.</span>
                  {ev.label}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest">Not scored</span>
              </li>
            );
          }
          const row = results.get(ev.id);
          const complete = isComplete(row);
          const status = !row ? 'Tap to score' : complete ? 'Final' : 'In progress';
          return (
            <li key={ev.id}>
              <button
                onClick={() => onOpen(ev.id)}
                className="flex w-full items-center justify-between gap-2 rounded-lg border border-field-line bg-field-panel px-4 py-3 text-left transition active:scale-[0.99]"
              >
                <span className="font-bold">
                  <span className="tabular mr-1 text-white/40">{ev.order}.</span>
                  {ev.label}
                </span>
                <span
                  className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest ${
                    row
                      ? complete
                        ? 'bg-white/15'
                        : 'bg-white/10 text-white/70'
                      : 'bg-white/5 text-white/50'
                  }`}
                >
                  {status}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
