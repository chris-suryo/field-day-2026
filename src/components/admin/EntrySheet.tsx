'use client';

import { useState, useTransition } from 'react';
import type { EventConfig } from '@/lib/config/events';
import type { EventResultRow } from '@/types/db';
import { ALL_TEAMS, type AllPlayResults, type BracketResults, type TeamKey } from '@/lib/scoring/types';
import { scoreEvent } from '@/lib/scoring';
import { TEAMS } from '@/lib/config/teams';
import { TEAM_INK } from '@/lib/color';
import AllPlayEntry from './AllPlayEntry';
import BracketEntry from './BracketEntry';
import { saveEventResult, clearEventResult } from '@/app/admin/actions';

type Payload = AllPlayResults | BracketResults;

function hasContent(p: Payload | null): boolean {
  if (!p) return false;
  if ('order' in p) return p.order.flat().length > 0;
  return p.semiWinners.some(Boolean) || !!p.final || !!p.third;
}

export default function EntrySheet({
  event,
  row,
  seedOrder,
  onClose,
}: {
  event: EventConfig;
  row: EventResultRow | null;
  seedOrder: TeamKey[];
  onClose: () => void;
}) {
  const [payload, setPayload] = useState<Payload | null>((row?.results as Payload) ?? null);
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const preview = payload ? scoreEvent(event.format, payload) : null;

  function save() {
    if (!payload) return;
    setError(null);
    start(async () => {
      try {
        await saveEventResult(event.id, payload);
        onClose();
      } catch (e) {
        setError((e as Error).message);
      }
    });
  }

  function clear() {
    setError(null);
    start(async () => {
      try {
        await clearEventResult(event.id);
        onClose();
      } catch (e) {
        setError((e as Error).message);
      }
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-field-line bg-field-ink p-4 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-black uppercase leading-none tracking-tight">
              {event.label}
            </h3>
            <span className="text-[11px] font-bold uppercase tracking-widest text-white/40">
              {event.format === 'bracket' ? 'Bracket' : 'All-Play'}
            </span>
          </div>
          <button onClick={onClose} className="rounded px-2 py-1 text-lg text-white/60">
            ✕
          </button>
        </div>

        {event.rules && (
          <details className="mb-3 rounded-lg border border-field-line bg-field-panel">
            <summary className="cursor-pointer list-none px-3 py-2 text-xs font-bold uppercase tracking-widest text-white/60">
              Rules
            </summary>
            <div className="space-y-2 px-3 pb-3 text-sm text-white/80">
              <p className="italic">{event.rules.summary}</p>
              <p>
                <span className="font-bold">Scoring: </span>
                {event.rules.scoring}
              </p>
            </div>
          </details>
        )}

        {event.format === 'bracket' ? (
          <BracketEntry
            initial={(row?.results as BracketResults) ?? null}
            seedOrder={seedOrder}
            onChange={setPayload}
          />
        ) : (
          <AllPlayEntry initial={(row?.results as AllPlayResults) ?? null} onChange={setPayload} />
        )}

        <div className="mt-4 rounded-lg border border-field-line bg-field-panel p-3">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-white/50">
            Points preview{preview?.complete ? ' · FINAL' : ''}
          </p>
          <div className="flex gap-1.5">
            {ALL_TEAMS.map((team) => {
              const pts = preview?.points[team];
              const t = TEAMS[team];
              return (
                <div
                  key={team}
                  className="flex flex-1 flex-col items-center rounded py-2"
                  style={{ backgroundColor: t.color, color: TEAM_INK }}
                >
                  <span className="text-[10px] font-black uppercase">{t.name}</span>
                  <span className="tabular text-xl font-black leading-none">{pts ?? '–'}</span>
                </div>
              );
            })}
          </div>
          {preview && !preview.complete && hasContent(payload) && (
            <p className="mt-2 text-xs text-white/40">Keep tapping to finish all placements.</p>
          )}
        </div>

        {error && <p className="mt-2 text-sm text-team-red">{error}</p>}

        <div className="mt-4 flex gap-2">
          {row && (
            <button
              onClick={clear}
              disabled={pending}
              className="rounded-lg border border-field-line px-4 py-3 font-bold text-white/70"
            >
              Clear
            </button>
          )}
          <button
            onClick={save}
            disabled={pending || !hasContent(payload)}
            className="flex-1 rounded-lg bg-white px-4 py-3 font-black uppercase tracking-wide text-field-ink disabled:opacity-40"
          >
            {pending ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
