import type { EventFormat } from '@/lib/scoring/types';

export interface EventRules {
  summary: string;
  howToPlay: string[];
  scoring: string;
  refNotes: string[];
}

export interface EventConfig {
  /** Stable id used as the event_results primary key. */
  id: string;
  label: string;
  /** Run/display order. */
  order: number;
  scored: boolean;
  format: EventFormat;
  /** Group label for the directions screen. */
  category: 'Warm-up' | 'Bracket' | 'All-Play' | 'Custom';
  rules?: EventRules;
}

/**
 * The 14 events in run order. Warm-ups (unscored icebreakers) run first.
 * 11 scored events × max 3 pts = 33 possible per team.
 *
 * Formats reflect the game-day rules doc (authoritative): bracket games use one
 * global master seed order (Semi A = Seed1 v Seed4, Semi B = Seed2 v Seed3);
 * Basketball Knockout and Die default to all_play per the doc. Any event's
 * format is a one-field change here.
 */
export const EVENTS: readonly EventConfig[] = [
  // ── Warm-ups (unscored) ──────────────────────────────────────────────
  {
    id: 'bingo_icebreaker',
    label: 'Bingo Board Icebreaker',
    order: 1,
    scored: false,
    format: 'unscored',
    category: 'Warm-up',
    rules: {
      summary:
        "Mingle and find people matching squares ('has a July birthday,' 'drove here today,' etc.).",
      howToPlay: [
        'Hand out bingo cards; everyone mingles to fill squares with names.',
        "First to a line (or blackout) shouts 'Bingo!'",
      ],
      scoring: 'Not scored — a mixer to get teams talking.',
      refNotes: ['Each person signs any one card only once — keeps people circulating.'],
    },
  },
  {
    id: 'sharks_minnows',
    label: 'Sharks & Minnows',
    order: 2,
    scored: false,
    format: 'unscored',
    category: 'Warm-up',
    rules: {
      summary: "Runners dash across while the 'sharks' in the middle try to tag them.",
      howToPlay: [
        'Mark two safe lines at opposite ends; pick 1–3 sharks in the middle.',
        "Sharks call 'Fishy, fishy, come out and play!' — minnows walk out.",
        "On 'Shark attack!', minnows sprint to the far line.",
        'Tagged minnows become sharks next round.',
        'Last minnow standing wins.',
      ],
      scoring:
        'Not scored for team points. The winner (last minnow) earns a small advantage or head-start in a later event (organizer decides which).',
      refNotes: [
        'Light two-finger tags only.',
        'Call boundaries clearly so no one runs out of the play area.',
      ],
    },
  },
  {
    id: 'cheer_creation',
    label: 'Cheer Creation',
    order: 3,
    scored: false,
    format: 'unscored',
    category: 'Warm-up',
    rules: {
      summary: 'Each team invents and performs a short team cheer/chant.',
      howToPlay: [
        'Give teams a few minutes to build a chant around their color/element.',
        'Each team performs it for the group.',
      ],
      scoring: 'Not scored — pure hype and team identity.',
      refNotes: ['Keep it clean and under ~30 seconds; every team performs once.'],
    },
  },

  // ── Scored events ────────────────────────────────────────────────────
  {
    id: 'water_balloon_toss',
    label: 'Water Balloon Toss',
    order: 4,
    scored: true,
    format: 'all_play',
    category: 'All-Play',
    rules: {
      summary:
        'Partners toss a water balloon back and forth, stepping apart each round — last dry team wins.',
      howToPlay: [
        'Each team fields pairs a few feet apart; all teams toss at once.',
        'On the call, everyone tosses to their partner and catches.',
        'After every successful round, catchers take one big step back.',
        'A dropped or popped balloon eliminates that pair.',
        "Keep going until one team's pair remains.",
      ],
      scoring:
        'Last team with an unbroken balloon = 1st. Rank the other three by the round their last pair was eliminated (lasted longer = higher). Finish order = 3/2/1/0.',
      refNotes: [
        'All teams step back on the same command so distances stay equal.',
        'A balloon that lands unbroken can be picked up and play continues.',
        "Run multiple pairs per team; track each team's best-surviving pair so a team isn't out on one drop.",
      ],
    },
  },
  {
    id: 'mini_soccer',
    label: 'Mini Soccer',
    order: 5,
    scored: true,
    format: 'bracket',
    category: 'Bracket',
    rules: {
      summary: 'Small-team soccer on a short field; most goals wins.',
      howToPlay: [
        '4v4 or 5v5 on the field (no keeper for 4v4); the rest of the team subs in.',
        'Kick off from center; ball out of bounds is kicked or thrown back in.',
        'No slide tackles; no deliberate heading.',
        'Rotate subs on stoppages so everyone plays.',
      ],
      scoring:
        'Most goals wins. Two halves (~8–10 min each, or shorter to fit the day). Semifinal → final + 3rd-place game. Placement = 3/2/1/0.',
      refNotes: [
        'Knockout tie → 3-minute golden goal, then a 3-shooter shootout.',
        'Confirm match length, field size, on-field count, and rotation given ~13 per team.',
      ],
    },
  },
  {
    id: 'basketball_knockout',
    label: 'Basketball Knockout',
    order: 6,
    scored: true,
    format: 'all_play',
    category: 'Bracket',
    rules: {
      summary: "Score before the person behind you does, or you're knocked out ('Lightning').",
      howToPlay: [
        'Players line up single file at the free-throw line; the first two get a ball.',
        'Player 1 shoots; if missed, rebound and shoot again fast from anywhere.',
        "The moment Player 1's first shot goes up, Player 2 shoots.",
        "If the person behind you scores before you do, you're out.",
        'Make it → pass the ball to the next in line and go to the back.',
      ],
      scoring:
        'Each team sends one champion into a 4-person final; last player standing = 1st, and finish order = 3/2/1/0.',
      refNotes: [
        'No knocking the ball out of hands unless everyone agrees first.',
        'One hoop, two balls; keep the line moving.',
        'Alternative: run as a team-vs-team bracket (confirm with organizer).',
      ],
    },
  },
  {
    id: 'stack_cup',
    label: 'Stack Cup',
    order: 7,
    scored: true,
    format: 'all_play',
    category: 'Custom',
    rules: {
      summary:
        "Fast, chaotic bounce-and-stack race around a big table; don't get stuck with the last cup.",
      howToPlay: [
        "Cups clustered in the middle; one full 'death cup' in the center. Two players across from each other each grab a cup and a ball.",
        'Bounce your ball into your cup; once you make it, pass cup + ball to the player on your right.',
        'Catch the player ahead and sink before them → stack your cup into theirs; they grab a fresh cup and keep going.',
        'Keep bouncing, passing, and stacking around the circle.',
        'Last person holding a cup when the middle empties drinks the death cup.',
      ],
      scoring:
        "Mix all 4 teams around the table. Score by counting 'stacks' landed per team over a timed round (most = 1st), or run team-vs-team heats. Finish order = 3/2/1/0.",
      refNotes: [
        'Ball must bounce once before going in.',
        'Knock over a stack = drink/penalty.',
        'Water or seltzer works for a park.',
        "Can also be run just-for-fun / not scored — organizer's call.",
      ],
    },
  },
  {
    id: 'brain_games',
    label: 'Brain Games',
    order: 8,
    scored: true,
    format: 'all_play',
    category: 'All-Play',
    rules: {
      summary:
        'Team trivia + spelling bee + a Back Bay cross-streets geography round; answers on whiteboards.',
      howToPlay: [
        'Each team huddles at a whiteboard. Emcee reads a question; teams get ~30 sec to write one answer.',
        "On 'boards up,' all teams reveal at once. Correct = 1 point. No erasing until judged.",
        'Spelling round: emcee says the word and uses it in a sentence; teams write and reveal.',
        'Geography round: name/order the Back Bay cross streets — Arlington, Berkeley, Clarendon, Dartmouth, Exeter, Fairfield, Gloucester, Hereford.',
      ],
      scoring: 'Most total correct across all rounds = 1st; rank the rest for 3/2/1/0.',
      refNotes: [
        'Confirm total question count and the trivia/spelling/geography split.',
        'Tiebreak = sudden-death bonus question.',
        'Decide geography weighting (per-street points vs one bonus).',
      ],
    },
  },
  {
    id: 'cornhole',
    label: 'Cornhole',
    order: 9,
    scored: true,
    format: 'bracket',
    category: 'Bracket',
    rules: {
      summary: 'Toss bean bags at a slanted board — sink it in the hole or land it on the board.',
      howToPlay: [
        'Two boards 27 ft apart, front edge to front edge (shorten to 12–15 ft if space is tight).',
        'Sides alternate tossing 4 bags each, underhand.',
        'Bag in the hole = 3, on the board = 1, on the ground = 0.',
        'Cancellation scoring: only one team scores per round — higher total minus lower total.',
        'Keep your foot behind the front of the board on every throw.',
      ],
      scoring:
        'First team to reach or exceed 21 points at the end of a round wins the match. Semifinal → final + 3rd-place game. Placement = 3/2/1/0.',
      refNotes: [
        'A bag hanging in the hole but held up by the board = 1 point.',
        'Foot over the line = that bag is dead and removed.',
        "No 'bust' rule — 21+ at end of a round wins.",
      ],
    },
  },
  {
    id: 'bocce_ball',
    label: 'Bocce Ball',
    order: 10,
    scored: true,
    format: 'bracket',
    category: 'Bracket',
    rules: {
      summary: 'Roll your balls closest to the little target ball to score.',
      howToPlay: [
        'One team tosses the small ball (pallino) past the center line to start.',
        'That team rolls the first bocce ball; then teams alternate — the team NOT closest keeps throwing.',
        'All 8 balls thrown (4 per team), then measure.',
        'Closest ball to the pallino wins the frame.',
      ],
      scoring:
        "Score 1 point for each of your balls closer than the opponent's nearest ball (max 4 per frame). Play to 12 (or highest at a time cap). Semifinal → final + 3rd-place game. Placement = 3/2/1/0.",
      refNotes: [
        'Tie on the closest ball = no points that frame.',
        'Measure center-of-pallino to edge-of-ball.',
        'The team that scored throws the pallino to start the next frame.',
      ],
    },
  },
  {
    id: 'pong',
    label: 'Beer Pong',
    order: 11,
    scored: true,
    format: 'bracket',
    category: 'Bracket',
    rules: {
      summary: 'Throw a ping-pong ball into the other team’s cups; sink them all to win.',
      howToPlay: [
        "10 cups per side in a triangle, filled with water or drink. Two side 'rinse' cups.",
        'Each team throws 2 balls per turn (one per player). Sink a cup, it’s pulled.',
        "Make both = 'balls back' — shoot again.",
        'Two re-racks per game (call it before you shoot) — commonly at 6 cups and at 3.',
        'Hit the last cup and the other team gets a redemption turn to force overtime (3 cups, no re-racks).',
      ],
      scoring:
        'Eliminate all the other team’s cups to win the match. Semifinal → final + 3rd-place game. Placement = 3/2/1/0.',
      refNotes: [
        'Elbow behind the table edge on the throw.',
        'A bounced ball can be swatted.',
        "Decide the 'bounce = 2 cups' house rule before starting.",
        'Alcohol optional — water works fine for a park.',
      ],
    },
  },
  {
    id: 'die',
    label: 'Die (Beer Die)',
    order: 12,
    scored: true,
    format: 'all_play',
    category: 'All-Play',
    rules: {
      summary:
        'Toss a die high across a table, trying to land it in the other team’s cup or off their end.',
      howToPlay: [
        'Players stand at opposite ends of a table; a cup near each corner.',
        "Toss the die underhand so it arcs above the minimum height (~10 ft). Defense yells 'low!' before it lands to void a low toss.",
        'Bounces off the opponent’s half to the floor uncaught = 1 (tink). Hits a cup then off = 2 (dink). Lands in a cup = 3 (sink).',
        'Defense negates a point with a clean ONE-handed catch after it hits the table.',
        "Say 'bizz' for five and 'buzz' for seven.",
      ],
      scoring:
        'Run a 4-team round — head-to-head games in a bracket, OR rank teams by total points across a timed round. Finish order = 3/2/1/0.',
      refNotes: [
        'Defense can’t touch the die before it hits the table/cup.',
        'Water in cups is fine for a park.',
        'Confirm bracket-vs-points format and winning score with the organizer.',
      ],
    },
  },
  {
    id: 'tug_o_war',
    label: "Tug o' War",
    order: 13,
    scored: true,
    format: 'bracket',
    category: 'Bracket',
    rules: {
      summary: "Two teams pull the rope; drag the other side's marker past the line to win.",
      howToPlay: [
        'Center the rope over the center line; a marker ~13 ft either side of the center tape.',
        "On 'Pull!', both teams heave.",
        'When one side’s marker crosses the center line, that pull is won.',
        'Pull underarm — no wrapping the rope around bodies, no sitting or planting hands on the ground.',
        'Best of 3 pulls; switch ends between pulls.',
      ],
      scoring:
        'Win 2 of 3 pulls to win the match. Semifinal (1v4, 2v3) → final + 3rd-place game. Placement = 3/2/1/0.',
      refNotes: [
        'Set a fixed, equal number of pullers per side (TWIF teams use 8).',
        'No cleats/spikes that gouge; closed-toe shoes.',
        'Getting dragged = keep pulling until the marker crosses.',
      ],
    },
  },
  {
    id: 'mega_relay_race',
    label: 'Mega Relay Race',
    order: 14,
    scored: true,
    format: 'all_play',
    category: 'Custom',
    rules: {
      summary:
        'One big 8-leg relay circuit; each team runs all legs baton-style, first to finish wins.',
      howToPlay: [
        'Leg order: 1) three-legged, 2) wheelbarrow, 3) leap frog, 4) egg & spoon, 5) crab walk, 6) back-to-back, 7) balloon pop/smash, 8) sprint to the finish.',
        "Each leg runs to the handoff point (or down-and-back), then 'hands the baton' to the next leg.",
        "For 2-person legs, the 'baton' is the tag — both runners must tag the next leg to release it.",
      ],
      scoring:
        'First team to complete all 8 legs wins. Finish order across the 4 teams = 3/2/1/0.',
      refNotes: [
        '4 solo legs + 4 two-person legs = 12 slots, so with ~13 per team one person doubles up or floats.',
        'Equipment: leg ties/bandanas, spoons + eggs, balloons (spares), cones for turnarounds.',
        'Confirm headcount per leg, whether people repeat, legal 2-person handoff, and drop/foul penalties.',
      ],
    },
  },
];

export const SCORED_EVENTS: readonly EventConfig[] = EVENTS.filter((e) => e.scored);
export const eventById = (id: string): EventConfig | undefined =>
  EVENTS.find((e) => e.id === id);

/** Max points achievable by a single team across all scored events. */
export const MAX_POINTS = SCORED_EVENTS.length * 3;
