import { isAuthed } from '@/lib/auth/passcode';
import { createReadClient } from '@/lib/supabase/server';
import type { AwardRow, EventResultRow, SettingRow } from '@/types/db';
import AdminGate from '@/components/admin/AdminGate';
import AdminClient from './AdminClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!(await isAuthed())) {
    return <AdminGate />;
  }

  const sb = await createReadClient();
  const [resultsRes, awardsRes, settingsRes] = await Promise.all([
    sb.from('event_results').select('*'),
    sb.from('awards').select('*'),
    sb.from('settings').select('*'),
  ]);

  return (
    <AdminClient
      initial={{
        results: (resultsRes.data ?? []) as EventResultRow[],
        awards: (awardsRes.data ?? []) as AwardRow[],
        settings: (settingsRes.data ?? []) as SettingRow[],
      }}
    />
  );
}
