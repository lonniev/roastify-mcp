// How a page is used — three parts in this order: the idea, the controls,
// then the same work from an agent.

import { Link, Navigate, useParams } from "react-router-dom";
import { GUIDE_META, GUIDED, isGuided, type GuidedPage } from "../lib/guides";
import { useT, type Translate } from "../i18n";
import type { Guide } from "../views/howto/types";
import { catalog } from "../views/howto/catalog";
import { designs } from "../views/howto/designs";
import { bench } from "../views/howto/bench";
import { wallet } from "../views/howto/wallet";
import TourButton from "./TourButton";

const GUIDES: Record<GuidedPage, (t: Translate) => Guide> = {
  catalog, designs, bench, wallet,
};

const card = "rounded-xl border border-stone-200 bg-white dark:border-zinc-800 dark:bg-zinc-900";

export default function HowToPage() {
  const { page } = useParams();
  if (!page || !isGuided(page)) return <Navigate to="/help" replace />;
  return <HowTo page={page} />;
}

export function HelpIndex() {
  const t = useT();
  return (
    <div className="mx-auto max-w-[90rem] px-4 py-6">
      <h1 className="text-xl font-semibold tracking-tight">{t("views.howTo.indexTitle")}</h1>
      <p className="mt-1 text-sm text-stone-500 dark:text-zinc-400">{t("views.howTo.indexLede")}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {GUIDED.map((p) => {
          const meta = GUIDE_META[p];
          return (
            <Link key={p} to={`/help/${p}`} className={`${card} p-4 transition-colors hover:border-amber-300 dark:hover:border-amber-500/40`}>
              <div className="text-lg">{meta.emoji} {meta.title}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-stone-400 dark:text-zinc-500">{meta.eyebrow}</div>
              <p className="mt-2 text-sm text-stone-600 dark:text-zinc-400">{meta.said}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function HowTo({ page }: { page: GuidedPage }) {
  const t = useT();
  const meta = GUIDE_META[page];
  const g = GUIDES[page](t);
  const href = page === "catalog" ? "/" : `/${page}`;
  return (
    <article className="mx-auto max-w-[90rem] px-4 py-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            <span className="mr-1.5" aria-hidden="true">{meta.emoji}</span>
            {t("views.howTo.title", { page: meta.title })}
          </h1>
          <p className="text-xs uppercase tracking-widest text-stone-400 dark:text-zinc-500">{meta.eyebrow}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Link to={href} title={t("views.howTo.goTo", { page: meta.title })}
            className="inline-flex items-center rounded-lg border border-stone-300 px-3 py-1.5 text-sm transition-colors hover:bg-stone-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
            {t("views.howTo.open", { page: meta.title })}
          </Link>
          <TourButton page={page} />
          <Link to="/help" title={t("views.howTo.allGuides")}
            className="inline-flex items-center rounded-lg border border-stone-300 px-3 py-1.5 text-sm transition-colors hover:bg-stone-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
            {t("views.howTo.guides")}
          </Link>
        </div>
      </div>

      <p className="text-base font-medium">{g.claim}</p>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-400">{g.phenomenon}</div>
      {g.facts && (
        <dl className={`mt-4 grid gap-3 sm:grid-cols-3 ${card} p-4`}>
          {g.facts.map(([k, v]) => (
            <div key={String(k)}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-zinc-500">{k}</dt>
              <dd className="mt-1 text-sm">{v}</dd>
            </div>
          ))}
        </dl>
      )}

      <h2 className="mt-8 mb-1 text-lg font-semibold">🧭 {t("views.howTo.using")}</h2>
      <p className="mb-3 text-xs text-stone-500 dark:text-zinc-400">{t("views.howTo.usingIntro")}</p>
      {g.using.map((u) => (
        <section key={u.heading} className="mb-4">
          <h3 className="mb-1.5 text-sm font-semibold">
            <span className="mr-1" aria-hidden="true">{u.emoji}</span>{u.heading}
          </h3>
          <dl className={`divide-y divide-stone-100 dark:divide-zinc-800 ${card}`}>
            {u.steps.map(([control, does], i) => (
              <div key={i} className="grid gap-x-4 gap-y-1 px-3.5 py-2.5 sm:grid-cols-[11rem_1fr]">
                <dt className="text-sm font-semibold">{control}</dt>
                <dd className="text-sm leading-relaxed text-stone-700 dark:text-zinc-300">{does}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <h2 className="mt-8 mb-1 text-lg font-semibold">🤖 {t("views.howTo.fromAgent")}</h2>
      <p className="mb-3 text-sm leading-relaxed">{g.agent.lead}</p>
      <div className={`${card} border-l-4 border-l-amber-400 px-4 py-3`}>
        <p className="text-xs uppercase tracking-wider text-stone-400 dark:text-zinc-500">{t("views.howTo.youSay")}</p>
        <p className="mt-1 text-sm italic leading-relaxed">{t("views.howTo.quoted", { say: g.agent.say })}</p>
        <p className="mt-3 text-xs uppercase tracking-wider text-stone-400 dark:text-zinc-500">{t("views.howTo.theAgent")}</p>
        <p className="mt-1 text-sm leading-relaxed">{g.agent.does}</p>
        <p className="mt-2.5 flex flex-wrap gap-1.5">
          {g.agent.tools.map((tool) => (
            <code key={tool} className="rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[0.65625rem] dark:border-zinc-700 dark:bg-zinc-950">
              {tool}
            </code>
          ))}
        </p>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-stone-500 dark:text-zinc-400">{t("views.howTo.share")}</p>
      <p className="mt-2 text-xs leading-relaxed text-stone-500 dark:text-zinc-400">{t("views.howTo.connecting")}</p>
    </article>
  );
}
