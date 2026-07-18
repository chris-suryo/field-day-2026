import type { PointsMap } from '@/lib/scoring/types';
import type { AllPlayResults, BracketResults } from '@/lib/scoring/types';

export interface EventResultRow {
  event_id: string;
  format: 'bracket' | 'all_play';
  results: AllPlayResults | BracketResults | Record<string, never>;
  points: PointsMap;
  updated_at: string;
}

export interface AwardRow {
  award_id: string;
  winner: string | null;
}

export interface SettingRow {
  key: string;
  value: unknown;
}
