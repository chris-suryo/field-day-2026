'use client';

import { useEffect, useState } from 'react';
import { ALL_TEAMS, type AllPlayResults, type TeamKey } from '@/lib/scoring/types';
import { TEAMS } from '@/lib/config/teams';
import { TEAM_INK } from '@/lib/color';

/** Starting placement number of slot `i` (accounts for ties in earlier slots). */
function startPlace(order: TeamKey[][], i: number): number {
  return 1 + order.slice(0, i).reduce((n, s) => n + s.length, 0);
}

export default function AllPlayEntry({
  initial,
  onChange,
}: {
  initial: AllPlayResults | null;
  onChange: (r: AllPlayResults) => void;
}) {
  const [order, setOrder] = useState<TeamKey[][]>(() => initial?.order ?? []);
  const [tieNext, setTieNext] = useState(false);

  // Report the initial payload once so the parent preview is seeded.
  useEffect(() => {
    onChange({ order });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const assigned = order.flat();
  const remaining = ALL_TEAMS.filter((t) => !assigned.includes(t));

  function commit(next: TeamKey[][]) {
    setOrder(next);
    onChange({ order: next });
  }

  function place(team: TeamKey) {
    if (tieNext && order.length > 0) {
      commit(order.map((s, i) => (i === order.length - 1 ? [...s, team] : s)));
    } else {
      commit([...order, [team]]);
    }
    setTieNext(false);
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-white/50">
          Tap teams in finish order
        </p>
        {remaining.length > 0 ? (
          <div className="grid grid-cols-2 gap-2">
            {remaining.map((team) => {
              const t = TEAMS[team];
              return (
                <button
                  key={team}
                  onClick={() => place(team)}
                  className="rounded-lg px-3 py-4 text-left font-black uppercase leading-tight"
                  style={{ backgroundColor: t.color, color: TEAM_INK }}
                >
                  {t.name}
                  <span className="block text-[11px] font-semibold opacity-80">{t.element}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-white/50">All four teams placed.</p>
        )}

        {remaining.length > 0 && order.length > 0 && (
          <label className="mt-2 flex items-center gap-2 text-sm text-white/70">
            <input
              type="checkbox"
              checked={tieNext}
              onChange={(e) => setTieNext(e.target.checked)}
            />
            Tie next team with place {startPlace(order, order.length - 1)}
          </label>
        )}
      </div>

      {order.length > 0 && (
        <div>
          <div className="mb-1 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-widest text-white/50">
              Finish order
            </p>
            <button onClick={() => commit([])} className="text-xs text-white/50 underline">
              Reset
            </button>
          </div>
          <ol className="space-y-1">
            {order.map((slot, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="tabular w-5 text-white/50">{startPlace(order, i)}</span>
                <span className="flex flex-1 flex-wrap gap-1">
                  {slot.map((team) => (
                    <span
                      key={team}
                      className="rounded px-2 py-1 text-sm font-bold"
                      style={{ backgroundColor: TEAMS[team].color, color: TEAM_INK }}
                    >
                      {TEAMS[team].name}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
