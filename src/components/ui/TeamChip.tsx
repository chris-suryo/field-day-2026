import { TEAMS } from '@/lib/config/teams';
import { TEAM_INK } from '@/lib/color';
import type { TeamKey } from '@/lib/scoring/types';

/** Small team pill in the team's color. The one place team hex meets UI. */
export function TeamChip({
  team,
  showElement = false,
  className = '',
}: {
  team: TeamKey;
  showElement?: boolean;
  className?: string;
}) {
  const t = TEAMS[team];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-sm font-bold ${className}`}
      style={{ backgroundColor: t.color, color: TEAM_INK }}
    >
      {t.name}
      {showElement && <span className="font-normal opacity-80">· {t.element}</span>}
    </span>
  );
}

export function TeamDot({ team, className = '' }: { team: TeamKey; className?: string }) {
  return (
    <span
      className={`inline-block h-3 w-3 rounded-sm ${className}`}
      style={{ backgroundColor: TEAMS[team].color }}
    />
  );
}
