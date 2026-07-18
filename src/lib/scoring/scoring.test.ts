import { describe, it, expect } from 'vitest';
import { scoreAllPlay } from './allPlay';
import { scoreBracket, seedOrderToSemis } from './bracket';
import { scoreEvent } from './index';
import { deriveStandings } from '@/lib/standings';
import { EVENTS, SCORED_EVENTS, MAX_POINTS } from '@/lib/config/events';
import { TEAM_ORDER } from '@/lib/config/teams';
import { ALL_TEAMS, type AllPlayResults, type BracketResults, type TeamKey } from './types';

const order = (...slots: TeamKey[][]): AllPlayResults => ({ order: slots });

describe('scoreAllPlay — no ties', () => {
  it('maps finish order to 3/2/1/0', () => {
    const { points, complete } = scoreAllPlay(order(['Red'], ['Blue'], ['Green'], ['Yellow']));
    expect(points).toEqual({ Red: 3, Blue: 2, Green: 1, Yellow: 0 });
    expect(complete).toBe(true);
  });
});

describe('scoreAllPlay — ties (competition ranking)', () => {
  it('tie for 1st → 3,3,1,0', () => {
    const { points } = scoreAllPlay(order(['Red', 'Blue'], ['Green'], ['Yellow']));
    expect(points).toEqual({ Red: 3, Blue: 3, Green: 1, Yellow: 0 });
  });

  it('tie for 2nd → 3,2,2,0', () => {
    const { points } = scoreAllPlay(order(['Red'], ['Blue', 'Green'], ['Yellow']));
    expect(points).toEqual({ Red: 3, Blue: 2, Green: 2, Yellow: 0 });
  });

  it('tie for 3rd → 3,2,1,1', () => {
    const { points } = scoreAllPlay(order(['Red'], ['Blue'], ['Green', 'Yellow']));
    expect(points).toEqual({ Red: 3, Blue: 2, Green: 1, Yellow: 1 });
  });

  it('triple tie for 1st → 3,3,3,0', () => {
    const { points } = scoreAllPlay(order(['Red', 'Blue', 'Green'], ['Yellow']));
    expect(points).toEqual({ Red: 3, Blue: 3, Green: 3, Yellow: 0 });
  });

  it('four-way tie → 3,3,3,3', () => {
    const { points } = scoreAllPlay(order(['Red', 'Blue', 'Green', 'Yellow']));
    expect(points).toEqual({ Red: 3, Blue: 3, Green: 3, Yellow: 3 });
  });
});

describe('scoreAllPlay — partial / malformed', () => {
  it('partial input scores known teams and flags incomplete', () => {
    const { points, complete } = scoreAllPlay(order(['Red'], ['Blue']));
    expect(points).toEqual({ Red: 3, Blue: 2 });
    expect(complete).toBe(false);
  });

  it('empty input never throws', () => {
    const { points, complete, warnings } = scoreAllPlay({ order: [] });
    expect(points).toEqual({});
    expect(complete).toBe(false);
    expect(warnings.length).toBeGreaterThan(0);
  });

  it('duplicate team is ignored with a warning', () => {
    const { points, warnings } = scoreAllPlay(order(['Red'], ['Red'], ['Blue'], ['Green']));
    expect(points.Red).toBe(3); // first placement wins
    expect(warnings.some((w) => w.includes('duplicate'))).toBe(true);
  });
});

describe('seedOrderToSemis', () => {
  it('pairs Seed1 v Seed4 and Seed2 v Seed3', () => {
    expect(seedOrderToSemis(['Red', 'Green', 'Blue', 'Yellow'])).toEqual([
      ['Red', 'Yellow'],
      ['Green', 'Blue'],
    ]);
  });
});

describe('scoreBracket', () => {
  const semis = seedOrderToSemis(['Red', 'Yellow', 'Green', 'Blue']);
  // semis = [['Red','Blue'], ['Yellow','Green']]

  it('full result assigns 3/2/1/0', () => {
    const r: BracketResults = {
      semis,
      semiWinners: ['Red', 'Yellow'],
      final: 'Red',
      third: 'Blue',
    };
    const { points, complete } = scoreBracket(r);
    expect(points).toEqual({ Red: 3, Yellow: 2, Blue: 1, Green: 0 });
    expect(complete).toBe(true);
  });

  it('only semis + final known → 1st/2nd set, 3rd/4th pending', () => {
    const r: BracketResults = {
      semis,
      semiWinners: ['Red', 'Yellow'],
      final: 'Red',
      third: null,
    };
    const { points, complete } = scoreBracket(r);
    expect(points).toEqual({ Red: 3, Yellow: 2 });
    expect(complete).toBe(false);
  });

  it('only third known (no final) → 3rd/4th set, 1st/2nd pending', () => {
    const r: BracketResults = {
      semis,
      semiWinners: ['Red', 'Yellow'],
      final: null,
      third: 'Blue',
    };
    const { points } = scoreBracket(r);
    expect(points).toEqual({ Blue: 1, Green: 0 });
  });

  it('nothing tapped → empty, incomplete', () => {
    const r: BracketResults = {
      semis,
      semiWinners: [null, null],
      final: null,
      third: null,
    };
    const { points, complete } = scoreBracket(r);
    expect(points).toEqual({});
    expect(complete).toBe(false);
  });

  it('illegal final pick is ignored with a warning, never scored wrong', () => {
    const r: BracketResults = {
      semis,
      semiWinners: ['Red', 'Yellow'],
      final: 'Green', // Green lost its semi — not a finalist
      third: null,
    };
    const { points, warnings } = scoreBracket(r);
    expect(points.Green).toBeUndefined();
    expect(warnings.some((w) => w.includes('final winner'))).toBe(true);
  });
});

describe('scoreEvent dispatcher', () => {
  it('routes all_play', () => {
    const { points } = scoreEvent('all_play', order(['Red'], ['Blue'], ['Green'], ['Yellow']));
    expect(points).toEqual({ Red: 3, Blue: 2, Green: 1, Yellow: 0 });
  });
  it('unscored yields no points', () => {
    expect(scoreEvent('unscored', order()).points).toEqual({});
  });
});

describe('deriveStandings', () => {
  it('sums points and ranks; equal totals share a rank', () => {
    const standings = deriveStandings([
      { Red: 3, Blue: 2, Green: 1, Yellow: 0 },
      { Red: 0, Blue: 1, Green: 2, Yellow: 3 },
    ]);
    // Red 3, Blue 3, Green 3, Yellow 3 → all rank 1
    expect(standings.every((s) => s.total === 3)).toBe(true);
    expect(standings.every((s) => s.rank === 1)).toBe(true);
  });

  it('ranks a clear leader', () => {
    const standings = deriveStandings([{ Red: 3, Blue: 2, Green: 1, Yellow: 0 }]);
    expect(standings[0]).toMatchObject({ team: 'Red', total: 3, rank: 1 });
    expect(standings[3]).toMatchObject({ team: 'Yellow', total: 0, rank: 4 });
  });
});

describe('config invariants', () => {
  it('has exactly 11 scored events (33 max points)', () => {
    expect(SCORED_EVENTS.length).toBe(11);
    expect(MAX_POINTS).toBe(33);
  });

  it('has 14 events total with unique ids and contiguous order', () => {
    expect(EVENTS.length).toBe(14);
    expect(new Set(EVENTS.map((e) => e.id)).size).toBe(14);
    const orders = EVENTS.map((e) => e.order).sort((a, b) => a - b);
    expect(orders).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
  });

  it('every scored event is bracket or all_play; unscored events are format unscored', () => {
    for (const e of EVENTS) {
      if (e.scored) expect(['bracket', 'all_play']).toContain(e.format);
      else expect(e.format).toBe('unscored');
    }
  });

  it('team order is a permutation of the four teams', () => {
    expect([...TEAM_ORDER].sort()).toEqual([...ALL_TEAMS].sort());
  });

  it('a complete no-tie all_play result yields the multiset {3,2,1,0} summing to 6', () => {
    const { points } = scoreAllPlay(order(['Yellow'], ['Green'], ['Blue'], ['Red']));
    const vals = Object.values(points).sort((a, b) => a - b);
    expect(vals).toEqual([0, 1, 2, 3]);
    expect(vals.reduce((a, b) => a + b, 0)).toBe(6);
  });
});
