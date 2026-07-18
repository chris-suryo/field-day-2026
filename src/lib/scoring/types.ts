// Domain types for the scoring engine. Zero dependencies — this is the
// canonical source of team identity and placement points.

export type TeamKey = 'Red' | 'Green' | 'Blue' | 'Yellow';

/** Config formats. Stored event_results rows only ever use 'bracket' | 'all_play'. */
export type EventFormat = 'bracket' | 'all_play' | 'unscored';

/** Canonical team order (also the default seeding order 1→4). */
export const ALL_TEAMS: readonly TeamKey[] = ['Red', 'Green', 'Blue', 'Yellow'];

export type PointsMap = Partial<Record<TeamKey, number>>;

/** Finishing position (1-based) → points. Positions beyond 4th score 0. */
export const PLACE_POINTS: Record<number, number> = { 1: 3, 2: 2, 3: 1, 4: 0 };

/**
 * all_play (and the folded-in "heats"): rank slots in finishing order.
 * Each inner array holds the team(s) sharing that slot — a tie drops two
 * teams into the same slot.
 * e.g. [['Red','Blue'],['Green'],['Yellow']] → tie for 1st.
 */
export interface AllPlayResults {
  order: TeamKey[][];
}

/**
 * bracket: two seeded semis + progressive taps. null = not yet decided,
 * so the engine can score partial (in-progress) entries safely.
 * semis pairing is snapshotted here at save time from the global seed order.
 */
export interface BracketResults {
  semis: [[TeamKey, TeamKey], [TeamKey, TeamKey]];
  semiWinners: [TeamKey | null, TeamKey | null];
  final: TeamKey | null; // winner of the Final → 1st
  third: TeamKey | null; // winner of the 3rd-place game → 3rd
}

export type ResultsPayload = AllPlayResults | BracketResults;

export interface ScoreResult {
  /** Only fully-determined teams appear. */
  points: PointsMap;
  /** true iff all four teams have determined points. */
  complete: boolean;
  /** Non-fatal validation notes (illegal pick, duplicate team, etc.). */
  warnings: string[];
}
