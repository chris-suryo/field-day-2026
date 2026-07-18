'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/app/admin/actions';

export default function AdminGate() {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);
  const [pending, start] = useTransition();
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(false);
    start(async () => {
      const { ok } = await login(passcode);
      if (ok) router.refresh();
      else setError(true);
    });
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6">
      <h1 className="font-display text-4xl font-black uppercase leading-none tracking-tight">
        Field Day 2026
      </h1>
      <p className="mt-2 text-sm text-white/60">Scorekeeper access</p>

      <form onSubmit={submit} className="mt-6 space-y-3">
        <input
          type="password"
          inputMode="text"
          autoComplete="off"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
          placeholder="Passcode"
          className="w-full rounded-lg border border-field-line bg-field-panel px-4 py-3 text-lg outline-none focus:border-white/40"
        />
        {error && <p className="text-sm text-team-red">Incorrect passcode.</p>}
        <button
          type="submit"
          disabled={pending || !passcode}
          className="w-full rounded-lg bg-white px-4 py-3 font-black uppercase tracking-wide text-field-ink disabled:opacity-40"
        >
          {pending ? 'Checking…' : 'Enter'}
        </button>
      </form>

      <a
        href="/live"
        className="mt-6 text-center text-sm font-semibold text-white/50 underline"
      >
        View the public scoreboard →
      </a>
    </main>
  );
}
