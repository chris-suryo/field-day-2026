import Link from 'next/link';
import { EVENTS, type EventConfig } from '@/lib/config/events';

const SCORE_ROWS = [
  ['1st', 3],
  ['2nd', 2],
  ['3rd', 1],
  ['4th', 0],
] as const;

const GROUPS = [
  {
    key: 'bracket',
    title: 'Bracket Games',
    note: 'One master 1–4 seed order · Semi A = Seed 1 v 4, Semi B = Seed 2 v 3 · winners play the final, losers the 3rd-place game.',
  },
  {
    key: 'all_play',
    title: 'All-Play Games',
    note: 'All four teams at once · finish order = 3 / 2 / 1 / 0.',
  },
  {
    key: 'unscored',
    title: 'Warm-ups',
    note: 'Not scored — icebreakers to kick the day off.',
  },
] as const;

function GameCard({ ev }: { ev: EventConfig }) {
  return (
    <details className="group overflow-hidden rounded-xl border border-field-line bg-field-panel">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4">
        <span className="font-name text-2xl uppercase leading-none">{ev.label}</span>
        <span className="shrink-0 text-2xl leading-none text-cream/30 transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      {ev.rules && (
        <div className="space-y-4 px-4 pb-5 text-[15px] leading-7 text-cream/90">
          <p className="text-cream/75">{ev.rules.summary}</p>
          <div>
            <div className="mb-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-team-yellow">
              How to play
            </div>
            <ul className="list-disc space-y-1.5 pl-5 marker:text-cream/40">
              {ev.rules.howToPlay.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-team-yellow">
              Scoring
            </div>
            <p>{ev.rules.scoring}</p>
          </div>
          {ev.rules.refNotes.length > 0 && (
            <div>
              <div className="mb-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-cream/45">
                Ref notes
              </div>
              <ul className="list-disc space-y-1.5 pl-5 text-cream/65 marker:text-cream/30">
                {ev.rules.refNotes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </details>
  );
}

export default function RulesScreen() {
  return (
    <main className="mx-auto min-h-[100dvh] max-w-2xl pb-16">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-field-ink/95 px-4 py-3 backdrop-blur">
        <span className="font-name text-2xl leading-none">
          FIELD DAY <span className="text-team-yellow">’26</span>{' '}
          <span className="text-cream/40">· RULES</span>
        </span>
        <Link
          href="/live"
          className="text-xs font-bold uppercase tracking-widest text-cream/60 underline"
        >
          Live ↗
        </Link>
      </header>

      <div className="px-3 pt-3">
        <div className="rounded-xl border border-field-line bg-field-panel px-4 py-4">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-cream/55">
            Scoring — every scored game
          </div>
          <div className="mt-2.5 flex gap-2">
            {SCORE_ROWS.map(([place, pts]) => (
              <div key={place} className="flex flex-1 flex-col items-center rounded-lg bg-field-ink py-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-cream/60">
                  {place}
                </span>
                <span className="font-num text-3xl leading-none">{pts}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {GROUPS.map((g) => {
        const items = EVENTS.filter((e) => e.format === g.key).sort((a, b) => a.order - b.order);
        if (items.length === 0) return null;
        return (
          <section key={g.key} className="px-3 pt-7">
            <h2 className="font-name text-2xl uppercase tracking-wide">{g.title}</h2>
            <p className="mb-3 mt-1 text-[13px] leading-relaxed text-cream/60">{g.note}</p>
            <div className="space-y-2">
              {items.map((ev) => (
                <GameCard key={ev.id} ev={ev} />
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
