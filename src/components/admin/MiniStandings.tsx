import { TEAMS } from '@/lib/config/teams';
import { TEAM_INK } from '@/lib/color';
import type { Standing } from '@/lib/standings';

export default function MiniStandings({ standings }: { standings: Standing[] }) {
  return (
    <div className="flex gap-1.5">
      {standings.map((s) => {
        const t = TEAMS[s.team];
        return (
          <div
            key={s.team}
            className="flex flex-1 items-center justify-between rounded px-2 py-1.5"
            style={{ backgroundColor: t.color, color: TEAM_INK }}
          >
            <span className="text-[11px] font-black uppercase">{t.name}</span>
            <span className="tabular text-lg font-black leading-none">{s.total}</span>
          </div>
        );
      })}
    </div>
  );
}
