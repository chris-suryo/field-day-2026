'use client';

import { useState, useTransition } from 'react';
import { TEAMS } from '@/lib/config/teams';
import { TEAM_INK } from '@/lib/color';
import type { TeamKey } from '@/lib/scoring/types';
import { saveSeedOrder } from '@/app/admin/actions';

export default function SeedControl({ seedOrder }: { seedOrder: TeamKey[] }) {
  const [order, setOrder] = useState<TeamKey[]>(seedOrder);
  const [pending, start] = useTransition();
  const [saved, setSaved] = useState(false);

  const dirty = order.join() !== seedOrder.join();

  function move(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    const copy = [...order];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    setOrder(copy);
    setSaved(false);
  }

  function save() {
    start(async () => {
      await saveSeedOrder(order);
      setSaved(true);
    });
  }

  return (
    <section className="px-3 pt-3">
      <details className="rounded-lg border border-field-line bg-field-panel">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3">
          <span className="text-sm font-bold uppercase tracking-widest text-white/70">
            Bracket seeds
          </span>
          <span className="text-xs text-white/50">
            {order.map((t, i) => `${i + 1}·${TEAMS[t].name}`).join('  ')}
          </span>
        </summary>
        <div className="px-4 pb-4">
          <p className="mb-3 text-xs text-white/50">
            Master 1–4 seed order for every bracket game. Semis pair Seed&nbsp;1 v&nbsp;4 and
            Seed&nbsp;2 v&nbsp;3.
          </p>
          <ol className="space-y-1.5">
            {order.map((team, i) => {
              const t = TEAMS[team];
              return (
                <li key={team} className="flex items-center gap-2">
                  <span className="tabular w-6 text-center text-lg font-black text-white/60">
                    {i + 1}
                  </span>
                  <span
                    className="flex-1 rounded px-3 py-2 font-bold"
                    style={{ backgroundColor: t.color, color: TEAM_INK }}
                  >
                    {t.name} · {t.element}
                  </span>
                  <button
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    className="rounded bg-white/10 px-3 py-2 disabled:opacity-30"
                    aria-label="Move up"
                  >
                    ▲
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={i === order.length - 1}
                    className="rounded bg-white/10 px-3 py-2 disabled:opacity-30"
                    aria-label="Move down"
                  >
                    ▼
                  </button>
                </li>
              );
            })}
          </ol>
          <button
            onClick={save}
            disabled={pending || !dirty}
            className="mt-3 w-full rounded-lg bg-white px-4 py-2.5 font-black uppercase tracking-wide text-field-ink disabled:opacity-40"
          >
            {pending ? 'Saving…' : saved && !dirty ? 'Saved ✓' : 'Save seeds'}
          </button>
        </div>
      </details>
    </section>
  );
}
