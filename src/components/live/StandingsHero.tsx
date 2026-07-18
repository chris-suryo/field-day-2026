import { TEAMS } from '@/lib/config/teams';
import { TEAM_INK } from '@/lib/color';
import type { Standing } from '@/lib/standings';
import type { TeamKey } from '@/lib/scoring/types';

/** The jumbotron — a wall of team color, ranked, with monstrous Anton totals. */
export default function StandingsHero({
  standings,
  firsts,
}: {
  standings: Standing[];
  firsts: Record<TeamKey, number>;
}) {
  return (
    <section className="px-3 pt-3">
      <ol className="space-y-1.5">
        {standings.map((s, i) => {
          const t = TEAMS[s.team];
          const isLeader = s.rank === 1 && s.total > 0;
          const f = firsts[s.team] ?? 0;
          return (
            <li
              key={s.team}
              className="animate-rowin overflow-hidden rounded-2xl"
              style={{ backgroundColor: t.color, color: TEAM_INK, animationDelay: `${i * 60}ms` }}
            >
              <div className={`flex items-center gap-3 px-4 ${isLeader ? 'py-5' : 'py-4'}`}>
                <span
                  className="font-num w-9 flex-none text-center leading-none"
                  style={{ fontSize: isLeader ? '3.25rem' : '2.6rem', color: 'rgba(22,19,15,0.24)' }}
                >
                  {s.rank}
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    className="font-name uppercase leading-[0.85]"
                    style={{ fontSize: isLeader ? '2.6rem' : '2.05rem' }}
                  >
                    {t.name}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold">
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
                  style={{ fontSize: isLeader ? '5.25rem' : '4.25rem' }}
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
