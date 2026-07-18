import { scoreAllPlay } from './allPlay';
import { scoreBracket } from './bracket';
import type {
  AllPlayResults,
  BracketResults,
  EventFormat,
  ResultsPayload,
  ScoreResult,
} from './types';

/**
 * Single entry point used identically on the write path (server action) and in
 * client-side entry previews, so the stored `points` can never diverge from
 * what the scorekeeper saw.
 */
export function scoreEvent(format: EventFormat, results: ResultsPayload): ScoreResult {
  switch (format) {
    case 'all_play':
      return scoreAllPlay(results as AllPlayResults);
    case 'bracket':
      return scoreBracket(results as BracketResults);
    case 'unscored':
      return { points: {}, complete: false, warnings: [] };
    default:
      return { points: {}, complete: false, warnings: [`unknown format: ${String(format)}`] };
  }
}

export * from './types';
export { scoreAllPlay } from './allPlay';
export { scoreBracket, seedOrderToSemis } from './bracket';
