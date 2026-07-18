import {
  ALL_TEAMS,
  type BracketResults,
  type PointsMap,
  type ScoreResult,
  type TeamKey,
} from './types';

/**
 * Standard bracket from a master 1→4 seed order:
 *   Semifinal A = Seed 1 vs Seed 4
 *   Semifinal B = Seed 2 vs Seed 3
 * Winners meet in the Final (1st/2nd); losers play the 3rd-place game (3rd/4th).
 */
export function seedOrderToSemis(
  order: readonly TeamKey[],
): [[TeamKey, TeamKey], [TeamKey, TeamKey]] {
  const [s1, s2, s3, s4] = order;
  return [
    [s1, s4],
    [s2, s3],
  ];
}

/**
 * Score a bracket result. Two independent sub-decisions:
 *   - the Final decides 1st/2nd among the two semi winners,
 *   - the 3rd-place game decides 3rd/4th among the two semi losers.
 * Each is assigned only when fully determined, so a final-set-but-third-pending
 * state scores correctly. Illegal picks are ignored with a warning — never
 * scored wrong. Pure and total.
 */
export function scoreBracket(r: BracketResults): ScoreResult {
  const points: PointsMap = {};
  const warnings: string[] = [];

  if (!r || !r.semis) {
    return { points, complete: false, warnings: ['bracket: no semis set'] };
  }

  const [semiA, semiB] = r.semis;
  const [rawWinA, rawWinB] = r.semiWinners ?? [null, null];

  const otherOf = (pair: readonly [TeamKey, TeamKey], w: TeamKey | null): TeamKey | null =>
    w == null ? null : pair[0] === w ? pair[1] : pair[1] === w ? pair[0] : null;

  if (rawWinA && !semiA.includes(rawWinA)) warnings.push('semiWinner[0] not in semi A');
  if (rawWinB && !semiB.includes(rawWinB)) warnings.push('semiWinner[1] not in semi B');

  const winA = rawWinA && semiA.includes(rawWinA) ? rawWinA : null;
  const winB = rawWinB && semiB.includes(rawWinB) ? rawWinB : null;

  const finalists = [winA, winB].filter(Boolean) as TeamKey[];
  const losers = [otherOf(semiA, winA), otherOf(semiB, winB)].filter(Boolean) as TeamKey[];

  // Final → 1st / 2nd (needs both semi winners known + a legal final pick).
  if (finalists.length === 2 && r.final && finalists.includes(r.final)) {
    points[r.final] = 3;
    points[finalists.find((t) => t !== r.final)!] = 2;
  } else if (r.final && finalists.length === 2) {
    warnings.push('final winner not among both semi winners');
  }

  // 3rd-place game → 3rd / 4th (independent of the final).
  if (losers.length === 2 && r.third && losers.includes(r.third)) {
    points[r.third] = 1;
    points[losers.find((t) => t !== r.third)!] = 0;
  } else if (r.third && losers.length === 2) {
    warnings.push('third winner not among both semi losers');
  }

  const complete = ALL_TEAMS.every((t) => t in points);
  return { points, complete, warnings };
}
