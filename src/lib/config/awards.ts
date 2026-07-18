export interface AwardConfig {
  id: string;
  label: string;
  /** Short hint shown under the award label. */
  blurb: string;
}

export const AWARDS: readonly AwardConfig[] = [
  { id: 'mvp', label: 'MVP', blurb: 'Most Valuable Player' },
  { id: 'rookie', label: 'Rookie of the Year', blurb: 'Breakout first-timer' },
  { id: 'opoy', label: 'OPOY', blurb: 'Offensive Player of the Year' },
  { id: 'dpoy', label: 'DPOY', blurb: 'Defensive Player of the Year' },
  { id: 'glue_guy', label: 'Glue Guy', blurb: 'Holds the team together' },
  { id: 'team_spirit', label: 'Smells Like Team Spirit', blurb: 'Most hype' },
  { id: 'comeback_kid', label: 'Comeback Kid', blurb: 'Best turnaround' },
  { id: 'highest_roller', label: 'Highest Roller', blurb: 'Biggest swing of the day' },
];

export const awardById = (id: string): AwardConfig | undefined =>
  AWARDS.find((a) => a.id === id);
