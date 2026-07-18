'use client';

import { useEffect, useState } from 'react';
import { seedOrderToSemis } from '@/lib/scoring/bracket';
import type { BracketResults, TeamKey } from '@/lib/scoring/types';
import { TEAMS } from '@/lib/config/teams';
import { TEAM_INK } from '@/lib/color';

function otherOf(pair: readonly [TeamKey, TeamKey], w: TeamKey | null): TeamKey | null {
  if (!w) return null;
  return pair[0] === w ? pair[1] : pair[1] === w ? pair[0] : null;
}

function Matchup({
  label,
  options,
  winner,
  onPick,
}: {
  label: string;
  options: [TeamKey, TeamKey];
  winner: TeamKey | null;
  onPick: (t: TeamKey) => void;
}) {
  return (
    <div>
      <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-white/50">{label}</p>
      <div className="grid grid-cols-2 gap-2">
        {options.map((team) => {
          const t = TEAMS[team];
          const selected = winner === team;
          return (
            <button
              key={team}
              onClick={() => onPick(team)}
              className={`rounded-lg px-3 py-3 text-left font-black uppercase leading-tight transition ${
                selected ? 'ring-2 ring-white' : 'opacity-90'
              }`}
              style={{ backgroundColor: t.color, color: TEAM_INK }}
            >
              {t.name}
              <span className="block text-[11px] font-semibold opacity-80">{t.element}</span>
              {selected && <span className="block text-[10px] font-bold">WINNER ✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function BracketEntry({
  initial,
  seedOrder,
  onChange,
}: {
  initial: BracketResults | null;
  seedOrder: TeamKey[];
  onChange: (r: BracketResults) => void;
}) {
  // Snapshot semis: prefer stored semis so reopening matches what was saved.
  const semis = initial?.semis ?? seedOrderToSemis(seedOrder);
  const [semiWinners, setSemiWinners] = useState<[TeamKey | null, TeamKey | null]>(
    () => initial?.semiWinners ?? [null, null],
  );
  const [final, setFinal] = useState<TeamKey | null>(() => initial?.final ?? null);
  const [third, setThird] = useState<TeamKey | null>(() => initial?.third ?? null);

  useEffect(() => {
    onChange({ semis, semiWinners, final, third });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pickSemi(idx: 0 | 1, team: TeamKey) {
    const sw: [TeamKey | null, TeamKey | null] = [...semiWinners] as [
      TeamKey | null,
      TeamKey | null,
    ];
    sw[idx] = team;
    // Changing a semifinalist invalidates downstream picks.
    setSemiWinners(sw);
    setFinal(null);
    setThird(null);
    onChange({ semis, semiWinners: sw, final: null, third: null });
  }

  function pickFinal(team: TeamKey) {
    setFinal(team);
    onChange({ semis, semiWinners, final: team, third });
  }

  function pickThird(team: TeamKey) {
    setThird(team);
    onChange({ semis, semiWinners, final, third: team });
  }

  const [winA, winB] = semiWinners;
  const finalists = [winA, winB].filter(Boolean) as TeamKey[];
  const losers = [otherOf(semis[0], winA), otherOf(semis[1], winB)].filter(Boolean) as TeamKey[];

  return (
    <div className="space-y-4">
      <Matchup
        label="Semifinal A — Seed 1 v 4"
        options={semis[0]}
        winner={winA}
        onPick={(t) => pickSemi(0, t)}
      />
      <Matchup
        label="Semifinal B — Seed 2 v 3"
        options={semis[1]}
        winner={winB}
        onPick={(t) => pickSemi(1, t)}
      />

      {finalists.length === 2 && (
        <Matchup
          label="Final — 1st / 2nd"
          options={finalists as [TeamKey, TeamKey]}
          winner={final}
          onPick={pickFinal}
        />
      )}

      {losers.length === 2 && (
        <Matchup
          label="3rd-place game — 3rd / 4th"
          options={losers as [TeamKey, TeamKey]}
          winner={third}
          onPick={pickThird}
        />
      )}
    </div>
  );
}
