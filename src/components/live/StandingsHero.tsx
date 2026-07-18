'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { TEAMS } from '@/lib/config/teams';
import { TEAM_INK } from '@/lib/color';
import type { Standing } from '@/lib/standings';
import type { TeamKey } from '@/lib/scoring/types';

// Run layout measurement before paint on the client; no-op on the server.
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * The jumbotron — a wall of team color that fills the whole viewport, ranked,
 * with monstrous Anton totals. When ranks change the bars slide (FLIP) into
 * their new positions so a lead change is felt, not just noticed.
 */
export default function StandingsHero({
  standings,
  firsts,
}: {
  standings: Standing[];
  firsts: Record<TeamKey, number>;
}) {
  const rowRefs = useRef<Map<TeamKey, HTMLLIElement>>(new Map());
  const prevTops = useRef<Map<TeamKey, number>>(new Map());

  useIsoLayoutEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const newTops = new Map<TeamKey, number>();
    rowRefs.current.forEach((el, team) => newTops.set(team, el.getBoundingClientRect().top));

    if (!reduce) {
      rowRefs.current.forEach((el, team) => {
        const prev = prevTops.current.get(team);
        const next = newTops.get(team);
        if (prev != null && next != null && Math.abs(prev - next) > 1) {
          el.style.transition = 'none';
          el.style.transform = `translateY(${prev - next}px)`;
          void el.offsetHeight; // force reflow so the invert is applied before the play
          el.style.transition = 'transform 480ms cubic-bezier(0.2, 0.8, 0.2, 1)';
          el.style.transform = '';
        }
      });
    }
    prevTops.current = newTops;
  }, [standings]);

  return (
    <section className="min-h-0 flex-1 px-3 pb-2 pt-2">
      <ol className="flex h-full flex-col gap-1.5">
        {standings.map((s) => {
          const t = TEAMS[s.team];
          const isLeader = s.rank === 1 && s.total > 0;
          const f = firsts[s.team] ?? 0;
          return (
            <li
              key={s.team}
              ref={(el) => {
                if (el) rowRefs.current.set(s.team, el);
                else rowRefs.current.delete(s.team);
              }}
              className={`relative min-h-0 overflow-hidden rounded-2xl ${
                isLeader ? 'flex-[1.4]' : 'flex-1'
              }`}
              style={{ backgroundColor: t.color, color: TEAM_INK }}
            >
              <div className="flex h-full items-center gap-3 px-4">
                <span
                  className="font-num flex-none text-center leading-none"
                  style={{
                    width: '1.4em',
                    fontSize: isLeader ? 'clamp(2.4rem,9vh,4rem)' : 'clamp(1.9rem,7vh,3.25rem)',
                    color: 'rgba(22,19,15,0.24)',
                  }}
                >
                  {s.rank}
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    className="font-name uppercase leading-[0.85]"
                    style={{
                      fontSize: isLeader ? 'clamp(2rem,7.5vh,3.4rem)' : 'clamp(1.55rem,5.5vh,2.6rem)',
                    }}
                  >
                    {t.name}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold">
                    <span className="uppercase tracking-[0.14em] opacity-70">{t.element}</span>
                    {f > 0 && (
                      <span className="opacity-60">
                        · {f} {f === 1 ? 'FIRST' : 'FIRSTS'}
                      </span>
                    )}
                    {isLeader && (
                      <span className="rounded-sm bg-cream/90 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-field-ink">
                        Leader
                      </span>
                    )}
                  </div>
                </div>
                <span
                  key={s.total}
                  className="font-num tabular animate-tick flex-none text-right leading-[0.72]"
                  style={{
                    fontSize: isLeader ? 'clamp(3.75rem,14vh,7rem)' : 'clamp(2.9rem,11vh,5.5rem)',
                  }}
                >
                  {s.total}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
