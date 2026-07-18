import Link from 'next/link';
import { EVENTS } from '@/lib/config/events';

const FORMAT_LABEL: Record<string, string> = {
  bracket: 'Bracket',
  all_play: 'All-Play',
  unscored: 'Warm-up',
};

const SCORE_ROWS = [
  ['1st', 3],
  ['2nd', 2],
  ['3rd', 1],
  ['4th', 0],
] as const;

export default function RulesScreen() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl pb-16">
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
        <div className="rounded-xl border border-field-line bg-field-panel px-4 py-3">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream/45">
            Scoring — every scored game
          </div>
          <div className="mt-2 flex gap-2">
            {SCORE_ROWS.map(([place, pts]) => (
              <div key={place} className="flex flex-1 flex-col items-center rounded-lg bg-field-ink py-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cream/50">
                  {place}
                </span>
                <span className="font-num text-2xl leading-none">{pts}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-cream/55">
            <span className="font-bold text-cream/80">Bracket games</span> use one master 1–4 seed
            order: Semifinal A = Seed&nbsp;1 v&nbsp;4, Semifinal B = Seed&nbsp;2 v&nbsp;3. Winners
            play the final (1st/2nd); losers play the 3rd-place game (3rd/4th).
          </p>
        </div>
      </div>

      <div className="space-y-2 px-3 py-4">
        {EVENTS.map((ev) => (
          <details key={ev.id} className="overflow-hidden rounded-xl border border-field-line bg-field-panel">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3">
              <span className="flex items-baseline gap-2">
                <span className="font-num text-sm text-cream/35">
                  {String(ev.order).padStart(2, '0')}
                </span>
                <span className="font-name text-xl uppercase">{ev.label}</span>
              </span>
              <span
                className={`shrink-0 rounded px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-widest ${
                  ev.scored ? 'bg-cream/12 text-cream/80' : 'bg-cream/5 text-cream/40'
                }`}
              >
                {FORMAT_LABEL[ev.format]}
              </span>
            </summary>
            {ev.rules && (
              <div className="space-y-3 px-4 pb-4 text-sm text-cream/80">
                <p className="italic text-cream/70">{ev.rules.summary}</p>
                <div>
                  <div className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-team-yellow">
                    How to play
                  </div>
                  <ul className="list-disc space-y-1 pl-4 marker:text-cream/30">
                    {ev.rules.howToPlay.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-team-yellow">
                    Scoring
                  </div>
                  <p>{ev.rules.scoring}</p>
                </div>
                {ev.rules.refNotes.length > 0 && (
                  <div>
                    <div className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-cream/40">
                      Ref notes
                    </div>
                    <ul className="list-disc space-y-1 pl-4 text-cream/55 marker:text-cream/25">
                      {ev.rules.refNotes.map((n, i) => (
                        <li key={i}>{n}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </details>
        ))}
      </div>
    </main>
  );
}
