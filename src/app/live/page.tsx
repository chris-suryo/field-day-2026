import { createReadClient } from '@/lib/supabase/server';
import type { AwardRow, EventResultRow, SettingRow } from '@/types/db';
import LiveClient from './LiveClient';

// Always render fresh so the initial standings reflect the latest scores.
export const dynamic = 'force-dynamic';

export default async function LivePage() {
  const sb = await createReadClient();
  const [resultsRes, awardsRes, settingsRes] = await Promise.all([
    sb.from('event_results').select('*'),
    sb.from('awards').select('*'),
    sb.from('settings').select('*'),
  ]);

  return (
    <LiveClient
      initial={{
        results: (resultsRes.data ?? []) as EventResultRow[],
        awards: (awardsRes.data ?? []) as AwardRow[],
        settings: (settingsRes.data ?? []) as SettingRow[],
      }}
    />
  );
}
