// The Guide: a short intro (what Roastify does, and that history is
// preserved), then how each working page is used — the idea, the controls,
// and the same work from an agent. One page, with anchors for each section.
// /help/:page redirects here so older deep links still land.

import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { GUIDE_META, GUIDED, isGuided, type GuidedPage } from "../lib/guides";
import { useT, type Translate } from "../i18n";
import type { Guide } from "../views/howto/types";
import { catalog } from "../views/howto/catalog";
import { designs } from "../views/howto/designs";
import { bench } from "../views/howto/bench";
import { wallet } from "../views/howto/wallet";
import LabelDemo from "./LabelDemo";
import TourButton from "./TourButton";

const GUIDES: Record<GuidedPage, (t: Translate) => Guide> = {
  catalog, designs, bench, wallet,
};

const card = "rounded-xl border border-stone-200 bg-white dark:border-zinc-800 dark:bg-zinc-900";
const action = "inline-flex items-center whitespace-nowrap rounded-lg border border-stone-300 px-3 py-1.5 text-sm transition-colors hover:bg-stone-50 dark:border-zinc-700 dark:hover:bg-zinc-800";

export default function HowToPage() {
  const { page } = useParams();
  if (!page || !isGuided(page)) return <Navigate to="/help" replace />;
  return <Navigate to={`/help#${page}`} replace />;
}

export function HelpIndex() {
  const t = useT();
  useEffect(() => {
    const jump = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    };
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);
  return (
    <article className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight text-pretty">{t("views.howTo.indexTitle")}</h1>
      <p className="mt-2 max-w-[40rem] text-base leading-relaxed text-stone-600 text-pretty dark:text-zinc-400">{t("views.howTo.indexLede")}</p>
      <p className="mt-3 max-w-[40rem] text-sm leading-relaxed text-stone-600 text-pretty dark:text-zinc-400">{t("views.howTo.intro")}</p>

      <section id="history" className="mt-10 scroll-mt-6">
        <h2 className="text-lg font-semibold tracking-tight text-pretty">{t("views.howTo.historyTitle")}</h2>
        <p className="mt-2 max-w-[40rem] text-sm leading-relaxed text-stone-600 text-pretty dark:text-zinc-400">{t("views.howTo.historyLede")}</p>
        <LabelDemo />
      </section>

      <nav className="mt-10 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label={t("views.howTo.details")}>
        {GUIDED.map((p) => {
          const meta = GUIDE_META[p];
          return (
            <a key={p} href={`#${p}`} className="whitespace-nowrap font-medium text-amber-700 underline-offset-2 hover:underline dark:text-amber-400">
              {meta.emoji} {meta.title}
            </a>
          );
        })}
      </nav>

      <h2 className="mt-8 text-lg font-semibold tracking-tight">{t("views.howTo.details")}</h2>
      {GUIDED.map((p) => <HowTo key={p} page={p} />)}
    </article>
  );
}

function HowTo({ page }: { page: GuidedPage }) {
  const t = useT();
  const meta = GUIDE_META[page];
  const g = GUIDES[page](t);
  const href = page === "catalog" ? "/" : `/${page}`;
  return (
    <section id={page} className="mt-10 scroll-mt-6 border-t border-stone-200 pt-8 dark:border-zinc-800">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold tracking-tight text-pretty">
            <span className="mr-1.5" aria-hidden="true">{meta.emoji}</span>
            {t("views.howTo.title", { page: meta.title })}
          </h3>
          <p className="text-xs uppercase tracking-widest text-stone-400 dark:text-zinc-500">{meta.eyebrow}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Link to={href} title={t("views.howTo.goTo", { page: meta.title })} className={action}>
            {t("views.howTo.open", { page: meta.title })}
          </Link>
          <TourButton page={page} />
        </div>
      </div>

      <p className="max-w-[40rem] text-base font-medium text-pretty">{g.claim}</p>
      <div className="mt-3 max-w-[40rem] space-y-2 text-sm leading-relaxed text-stone-600 text-pretty dark:text-zinc-400">{g.phenomenon}</div>
      {g.facts && (
        <dl className={`mt-4 grid gap-3 md:grid-cols-3 ${card} p-4`}>
          {g.facts.map(([k, v]) => (
            <div key={String(k)} className="min-w-0">
              <dt className="text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-zinc-500">{k}</dt>
              <dd className="mt-1 text-sm text-pretty">{v}</dd>
            </div>
          ))}
        </dl>
      )}

      <h4 className="mt-8 mb-1 text-lg font-semibold">🧭 {t("views.howTo.using")}</h4>
      <p className="mb-3 text-xs text-stone-500 dark:text-zinc-400">{t("views.howTo.usingIntro")}</p>
      {g.using.map((u) => (
        <div key={u.heading} className="mb-4">
          <h5 className="mb-1.5 text-sm font-semibold">
            <span className="mr-1" aria-hidden="true">{u.emoji}</span>{u.heading}
          </h5>
          <dl className={`divide-y divide-stone-100 dark:divide-zinc-800 ${card}`}>
            {u.steps.map(([control, does], i) => (
              <div key={i} className="grid gap-x-4 gap-y-1 px-3.5 py-2.5 md:grid-cols-[11rem_1fr]">
                <dt className="text-sm font-semibold">{control}</dt>
                <dd className="min-w-0 text-sm leading-relaxed text-pretty text-stone-700 dark:text-zinc-300">{does}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}

      <h4 className="mt-8 mb-1 text-lg font-semibold">🤖 {t("views.howTo.fromAgent")}</h4>
      <p className="mb-3 max-w-[40rem] text-sm leading-relaxed text-pretty">{g.agent.lead}</p>
      <div className={`${card} border-l-4 border-l-amber-400 px-4 py-3`}>
        <p className="text-xs uppercase tracking-wider text-stone-400 dark:text-zinc-500">{t("views.howTo.youSay")}</p>
        <p className="mt-1 text-sm italic leading-relaxed text-pretty">{t("views.howTo.quoted", { say: g.agent.say })}</p>
        <p className="mt-3 text-xs uppercase tracking-wider text-stone-400 dark:text-zinc-500">{t("views.howTo.theAgent")}</p>
        <p className="mt-1 text-sm leading-relaxed text-pretty">{g.agent.does}</p>
        <p className="mt-2.5 flex flex-wrap gap-1.5">
          {g.agent.tools.map((tool) => (
            <code key={tool} className="whitespace-nowrap rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[0.65625rem] dark:border-zinc-700 dark:bg-zinc-950">
              {tool}
            </code>
          ))}
        </p>
      </div>
      <p className="mt-3 max-w-[40rem] text-xs leading-relaxed text-pretty text-stone-500 dark:text-zinc-400">{t("views.howTo.share")}</p>
      <p className="mt-2 max-w-[40rem] text-xs leading-relaxed text-pretty text-stone-500 dark:text-zinc-400">{t("views.howTo.connecting")}</p>
    </section>
  );
}
