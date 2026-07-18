const ITEM = 'flex-1 py-2.5 text-center text-[10px] font-extrabold uppercase tracking-[0.1em]';

export default function LiveNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto flex max-w-2xl border-t border-cream/10 bg-field-footer/95 backdrop-blur">
      <a href="#top" className={ITEM}>
        Standings
      </a>
      <a href="#results" className={`${ITEM} border-l border-cream/5`}>
        Results
      </a>
      <a href="#awards" className={`${ITEM} border-l border-cream/5`}>
        Awards
      </a>
      <a href="/directions" className={`${ITEM} border-l border-cream/5 text-team-yellow`}>
        Rules
      </a>
    </nav>
  );
}
