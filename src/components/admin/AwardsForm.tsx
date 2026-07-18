'use client';

import { useState, useTransition } from 'react';
import { AWARDS } from '@/lib/config/awards';
import { saveAward } from '@/app/admin/actions';
import type { AwardRow } from '@/types/db';

export default function AwardsForm({ awards }: { awards: Map<string, AwardRow> }) {
  return (
    <section className="px-3 py-4">
      <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-white/50">Awards</h2>
      <div className="space-y-2">
        {AWARDS.map((a) => (
          <AwardField
            key={a.id}
            id={a.id}
            label={a.label}
            blurb={a.blurb}
            initial={awards.get(a.id)?.winner ?? ''}
          />
        ))}
      </div>
    </section>
  );
}

function AwardField({
  id,
  label,
  blurb,
  initial,
}: {
  id: string;
  label: string;
  blurb: string;
  initial: string;
}) {
  const [value, setValue] = useState(initial);
  const [lastSaved, setLastSaved] = useState(initial);
  const [pending, start] = useTransition();
  const [saved, setSaved] = useState(false);

  function blur() {
    if (value === lastSaved) return;
    setSaved(false);
    start(async () => {
      await saveAward(id, value);
      setLastSaved(value);
      setSaved(true);
    });
  }

  return (
    <div>
      <label className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-white/50">
        <span>{label}</span>
        <span className="font-normal normal-case tracking-normal text-white/30">
          {pending ? 'Saving…' : saved ? 'Saved ✓' : blurb}
        </span>
      </label>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={blur}
        placeholder="Winner name"
        className="mt-0.5 w-full rounded-lg border border-field-line bg-field-panel px-3 py-2 outline-none focus:border-white/40"
      />
    </div>
  );
}
