import { SCORED_EVENTS } from '@/lib/config/events';

export default function LiveHeader({
  completed,
  current,
}: {
  completed: number;
  current: { label: string; phase: string } | null;
}) {
  return (
    <header className="sticky top-0 z-10 bg-field-ink/95 backdrop-blur">
      <div className="flex items-center justify-between px-4 pb-2 pt-3">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1.5 rounded-md bg-cream/10 px-2 py-1">
            <span className="h-2 w-2 rounded-full bg-team-red animate-live" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em]">Live</span>
          </span>
          <span className="font-name text-2xl leading-none">
            FIELD DAY <span className="text-team-yellow">’26</span>
          </span>
        </div>
        <div className="text-right">
          <div className="font-num text-base leading-none">
            {completed}
            <span className="opacity-40">/{SCORED_EVENTS.length}</span>
          </div>
          <div className="text-[7px] font-bold uppercase tracking-[0.2em] opacity-50">Events</div>
        </div>
      </div>
      {current && (
        <div className="flex items-center gap-2 border-y border-cream/10 bg-cream/[0.045] px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-team-green animate-live" />
          <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] opacity-55">
            Now scoring
          </span>
          <span className="text-[11px] font-bold uppercase">{current.label}</span>
          <span className="text-[9px] font-semibold uppercase tracking-wide opacity-40">
            · {current.phase}
          </span>
        </div>
      )}
    </header>
  );
}
