import { ALL_TEAMS, type TeamKey } from '@/lib/scoring/types';

export interface Team {
  key: TeamKey;
  /** Short name, e.g. "Red". */
  name: string;
  /** Element, e.g. "Fire". */
  element: string;
  /** Nation flavor, e.g. "Fire Nation". */
  nation: string;
  captain: string;
  /** Team hex — the four team colors ARE the palette. */
  color: string;
  roster: readonly string[];
}

/** Canonical order (matches the default 1→4 seed order). */
export const TEAM_ORDER: readonly TeamKey[] = ALL_TEAMS;

export const TEAMS: Record<TeamKey, Team> = {
  Red: {
    key: 'Red',
    name: 'Red',
    element: 'Fire',
    nation: 'Fire Nation',
    captain: 'Chris Suryo',
    color: '#D65A45',
    roster: [
      'Barryn Shark',
      'Titus Abraham',
      'Riley Templer',
      'Emma Breckwoldt',
      'Molida Chan',
      'Jackson Dial',
      'Patrick Klosek',
      'Leena Chacrone',
      'Amy Vaughan',
      'Sophie Steffey',
      'Claire Pettit',
      'Jonathan Malfas',
    ],
  },
  Green: {
    key: 'Green',
    name: 'Green',
    element: 'Earth',
    nation: 'Earth Kingdom',
    captain: 'Piper Cush',
    color: '#79B15A',
    roster: [
      'Miles Manning',
      'Alana Snelson',
      'Alex Schneider',
      'Robbie Haller',
      "Robert A'Hearn",
      'Erin Mangan',
      'Natalie Marinack',
      'Anna Pettit',
      'Ariana Suryo',
      'Summer Dong',
      'Matthew Toudouze',
      'Eashan Thakuria',
    ],
  },
  Blue: {
    key: 'Blue',
    name: 'Blue',
    element: 'Water',
    nation: 'Water Tribe',
    captain: 'Rose Hedderman',
    color: '#4C93C8',
    roster: [
      'Mara Cosentino',
      'Joey Centanni',
      'Danny McKenna',
      'Somadina Egbuna',
      'Nate Chartrand',
      'Ben Ajax',
      'Mayank',
      'Dani Topaz',
      'Manny Lopez',
      'Jenna Sheldon',
      'Fallon McBrien',
      'Allie Mooncotch',
    ],
  },
  Yellow: {
    key: 'Yellow',
    name: 'Yellow',
    element: 'Air',
    nation: 'Air Nomads',
    captain: 'Leke Semowo',
    color: '#E0A93C',
    roster: [
      'Matteo Caldera',
      'Matt Greenberg',
      'Jenn Aronow',
      'Sydney Wright',
      'Nicolette Angelotti',
      'Keara Polovick',
      'Remy Cush',
      'Jack Lawlor',
      'Grace McCrea',
      'Peyton Burda',
      'Jake Glass',
      'Ashley Kim',
    ],
  },
};

export const teamList = (): Team[] => TEAM_ORDER.map((k) => TEAMS[k]);
export const teamColor = (key: TeamKey): string => TEAMS[key].color;
