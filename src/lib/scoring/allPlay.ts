import {
  ALL_TEAMS,
  PLACE_POINTS,
  type AllPlayResults,
  type PointsMap,
  type ScoreResult,
  type TeamKey,
} from './types';

/**
 * Score an all_play result with competition ("1224") tie handling applied to
 * points: every team in a slot takes the STARTING position's points, and the
 * next slot starts at position + slot.length. So a tie for 1st yields 3,3,1,0.
 * Pure and total — never throws; partial input yields best-effort points.
 */
export function scoreAllPlay(r: AllPlayResults): ScoreResult {
  const points: PointsMap = {};
  const warnings: string[] = [];
  const seen = new Set<TeamKey>();
  let position = 1;

  for (const slot of r?.order ?? []) {
    const pts = PLACE_POINTS[position] ?? 0;
    for (const team of slot ?? []) {
      if (seen.has(team)) {
        warnings.push(`duplicate team ${team}`);
        continue;
      }
      seen.add(team);
      points[team] = pts;
    }
    position += (slot ?? []).length;
  }

  const complete = ALL_TEAMS.every((t) => t in points);
  if (!complete) warnings.push('incomplete: not all four teams ranked');
  return { points, complete, warnings };
}
