import { AWARDS } from '@/lib/config/awards';
import type { AwardRow } from '@/types/db';

export default function AwardsReveal({ awards }: { awards: Map<string, AwardRow> }) {
  return (
    <section id="awards" className="scroll-mt-16 px-3 pb-28">
      <h2 className="mb-3 font-name text-2xl uppercase tracking-wide">Awards</h2>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {AWARDS.map((a) => {
          const winner = awards.get(a.id)?.winner ?? null;
          return (
            <div key={a.id} className="rounded-xl border border-field-line bg-field-panel px-4 py-3">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream/45">
                {a.label}
              </div>
              <div
                className={`font-name text-2xl uppercase leading-tight ${
                  winner ? 'text-cream' : 'text-cream/25'
                }`}
              >
                {winner || 'TBD'}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
