import { ALL_TEAMS, type PointsMap, type TeamKey } from '@/lib/scoring/types';

export interface Standing {
  team: TeamKey;
  total: number;
  rank: number;
}

/**
 * Sum stored per-event points maps into ranked standings. Equal totals share a
 * rank (competition ranking); ties break to the canonical team order so the
 * board is stable frame-to-frame.
 */
export function deriveStandings(pointsMaps: PointsMap[]): Standing[] {
  const totals = Object.fromEntries(ALL_TEAMS.map((t) => [t, 0])) as Record<TeamKey, number>;
  for (const pm of pointsMaps) {
    for (const t of ALL_TEAMS) totals[t] += pm?.[t] ?? 0;
  }

  const ranked = ALL_TEAMS.map((t) => ({ team: t, total: totals[t] })).sort(
    (a, b) => b.total - a.total || ALL_TEAMS.indexOf(a.team) - ALL_TEAMS.indexOf(b.team),
  );

  let rank = 0;
  let prev = Infinity;
  return ranked.map((r, i) => {
    if (r.total !== prev) {
      rank = i + 1;
      prev = r.total;
    }
    return { team: r.team, total: r.total, rank };
  });
}

/** Count of 1st-place finishes (3-point results, ties included) per team. */
export function firstsByTeam(pointsMaps: PointsMap[]): Record<TeamKey, number> {
  const firsts = Object.fromEntries(ALL_TEAMS.map((t) => [t, 0])) as Record<TeamKey, number>;
  for (const pm of pointsMaps) {
    for (const t of ALL_TEAMS) if ((pm?.[t] ?? 0) === 3) firsts[t] += 1;
  }
  return firsts;
}

export interface EventPlacement {
  team: TeamKey;
  points: number;
  place: number;
}

/**
 * Rank the teams present in a single event's stored points map (competition
 * ranking; tied teams share a place). Only teams with recorded points appear —
 * used by the per-event results on /live.
 */
export function rankEventPoints(points: PointsMap): EventPlacement[] {
  const entries = (Object.entries(points) as [TeamKey, number][]).sort(
    (a, b) => b[1] - a[1] || ALL_TEAMS.indexOf(a[0]) - ALL_TEAMS.indexOf(b[0]),
  );
  let place = 0;
  let prev = Infinity;
  return entries.map(([team, pts], i) => {
    if (pts !== prev) {
      place = i + 1;
      prev = pts;
    }
    return { team, points: pts, place };
  });
}
