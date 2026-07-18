'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { AwardRow, EventResultRow, SettingRow } from '@/types/db';

export interface ScoreboardInitial {
  results: EventResultRow[];
  awards: AwardRow[];
  settings: SettingRow[];
}

/**
 * Subscribe to event_results / awards / settings and keep live Maps in sync.
 * Seeds from a server-fetched snapshot (no loading flash), then applies
 * INSERT/UPDATE/DELETE deltas. `flashEventId` marks the most recently changed
 * event so the UI can pulse it.
 */
export function useScoreboard(initial: ScoreboardInitial) {
  const [results, setResults] = useState(
    () => new Map(initial.results.map((r) => [r.event_id, r])),
  );
  const [awards, setAwards] = useState(
    () => new Map(initial.awards.map((a) => [a.award_id, a])),
  );
  const [settings, setSettings] = useState(
    () => new Map(initial.settings.map((s) => [s.key, s])),
  );
  const [flashEventId, setFlashEventId] = useState<string | null>(null);

  useEffect(() => {
    const sb = createClient();
    const channel = sb
      .channel('scoreboard')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'event_results' },
        (payload) => {
          if (payload.eventType === 'DELETE') {
            const id = (payload.old as EventResultRow).event_id;
            setResults((m) => {
              const n = new Map(m);
              n.delete(id);
              return n;
            });
          } else {
            const row = payload.new as EventResultRow;
            setResults((m) => new Map(m).set(row.event_id, row));
            setFlashEventId(row.event_id);
          }
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'awards' },
        (payload) => {
          if (payload.eventType === 'DELETE') {
            const id = (payload.old as AwardRow).award_id;
            setAwards((m) => {
              const n = new Map(m);
              n.delete(id);
              return n;
            });
          } else {
            const row = payload.new as AwardRow;
            setAwards((m) => new Map(m).set(row.award_id, row));
          }
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'settings' },
        (payload) => {
          if (payload.eventType === 'DELETE') {
            const key = (payload.old as SettingRow).key;
            setSettings((m) => {
              const n = new Map(m);
              n.delete(key);
              return n;
            });
          } else {
            const row = payload.new as SettingRow;
            setSettings((m) => new Map(m).set(row.key, row));
          }
        },
      )
      .subscribe();

    return () => {
      sb.removeChannel(channel);
    };
  }, []);

  // Clear the flash marker shortly after a change.
  useEffect(() => {
    if (!flashEventId) return;
    const t = setTimeout(() => setFlashEventId(null), 1600);
    return () => clearTimeout(t);
  }, [flashEventId]);

  return { results, awards, settings, flashEventId };
}
