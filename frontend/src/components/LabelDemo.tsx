// Two versions of one Colombia label, with the roast-scale change marked.
// Static: no MCP, no session. Drawn on the Guide and readable signed out.

export default function LabelDemo() {
  return (
    <div className="mt-5 flex flex-col items-center justify-center gap-6 min-[600px]:flex-row min-[600px]:gap-8">
      <LabelFace
        version="v1"
        caption="v1 · Medium · first stash"
        filled={2}
        ringed={0}
        level="Medium"
      />
      <span className="hidden text-lg text-stone-400 min-[600px]:inline dark:text-zinc-500" aria-hidden="true">→</span>
      <LabelFace
        version="v2"
        caption="v2 · Dark · nudge the roast scale"
        filled={4}
        ringed={2}
        level="Dark"
      />
    </div>
  );
}

function LabelFace({
  version, caption, filled, ringed, level,
}: {
  version: "v1" | "v2";
  caption: string;
  filled: number;
  ringed: number;
  level: string;
}) {
  const dots = [0, 1, 2, 3, 4];
  const firstRinged = filled - ringed;
  return (
    <figure className="m-0 shrink-0 text-center">
      <figcaption className="mb-2.5 font-mono text-xs text-stone-500 dark:text-zinc-400">
        <span className="mr-1.5 font-semibold text-amber-700 dark:text-amber-400">{version}</span>
        {caption.slice(caption.indexOf("·") + 1).trim()}
      </figcaption>
      <article
        className={`label-front label-${version} flex h-[268px] w-[200px] flex-col items-center rounded-[6px_6px_10px_10px] border border-stone-200 bg-linear-to-b from-amber-100/80 to-white px-4 pb-4 pt-5 shadow-sm dark:border-zinc-700 dark:from-amber-200/15 dark:to-zinc-900`}
      >
        <p className="m-0 text-[11px] uppercase tracking-[0.22em] text-stone-400 dark:text-zinc-500">single origin</p>
        <h3 className="mt-2 font-mono text-[22px] font-bold tracking-[0.08em] text-stone-900 dark:text-zinc-100">COLOMBIA</h3>
        <hr className="my-3.5 h-[1.5px] w-11 border-0 bg-amber-700/80 dark:bg-amber-500/70" />
        <div className="mt-auto flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400 dark:text-zinc-500">Roast</span>
          <div className="flex items-center gap-1.5" aria-label={`Roast scale, ${filled} of 5`}>
            {dots.map((i) => {
              const on = i < filled;
              const ring = on && i >= firstRinged && ringed > 0;
              const cls = [
                "roast-dot inline-block h-3 w-3 rounded-full border-[1.5px] border-stone-900 dark:border-zinc-100",
                on ? "on bg-stone-900 dark:bg-zinc-100" : "bg-transparent",
                ring ? "new shadow-[0_0_0_3px] shadow-amber-500/80 border-amber-500" : "",
              ].join(" ");
              return <i key={i} className={cls} />;
            })}
          </div>
          <b className="level mt-1 text-[13px] font-bold tracking-wide text-stone-900 dark:text-zinc-100">{level}</b>
        </div>
      </article>
    </figure>
  );
}
