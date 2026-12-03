// Unauthenticated landing hero. Typographic + a CSS gradient wash (no
// hand-drawn SVG scenery) and a single lucide glyph as the brand mark.
// Voice is descriptive-functional; the Tollbooth DPYC mention is discreet but
// always present, and pitches the real differentiator — operator-controlled
// dynamic pricing, not "no fees".

import { Coffee, Layers, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Tx, useTour } from "@tollbooth-dpyc/web/react";
import { useT, WORDS } from "../i18n";
import { tour } from "../lib/tour/targets";

export default function Hero() {
  const t = useT();
  useTour("welcome", { ready: true });
  return (
    <section className="relative overflow-hidden border-b border-stone-200 dark:border-zinc-800">
      {/* ambient gradient — pure CSS, decorative only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-amber-500/10 via-transparent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-[90rem] px-6 py-16 sm:py-20">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-500/15 text-amber-500 ring-1 ring-amber-500/30">
            <Coffee className="h-6 w-6" />
          </span>
          <div>
            <div className="text-2xl font-semibold tracking-tight">
              Roastify <span className="font-normal text-stone-400 dark:text-zinc-500">Design Bench</span>
            </div>
            <div className="text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400">
              {t("views.hero.tagline")}
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl" {...tour("welcome.title")}>
          {t("views.hero.title")}
        </h1>
        <div {...tour("welcome.lede")}>
        <p className="mt-4 text-base leading-relaxed text-stone-600 dark:text-zinc-400">
          <Tx
            ns={WORDS}
            k="views.hero.lede"
            components={{
              mcp: (
                <a
                  href="https://github.com/lonniev/roastify-mcp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-700 underline-offset-2 hover:underline dark:text-zinc-300"
                />
              ),
            }}
          />
        </p>
        <p className="mt-3 text-base leading-relaxed text-stone-600 dark:text-zinc-400">
          {t("views.hero.key")}
        </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3" {...tour("welcome.features")}>
          <Feature
            icon={<Coffee className="h-5 w-5" />}
            title={t("views.hero.catalog.title")}
            body={t("views.hero.catalog.body")}
          />
          <Feature
            icon={<Layers className="h-5 w-5" />}
            title={t("views.hero.designs.title")}
            body={t("views.hero.designs.body")}
          />
          <Feature
            icon={<Sparkles className="h-5 w-5" />}
            title={t("views.hero.artwork.title")}
            body={t("views.hero.artwork.body")}
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link to="/help" className="font-medium text-amber-700 underline-offset-2 hover:underline dark:text-amber-400">
            {t("ui.nav.guides")}
          </Link>
          <a href="/welcome/#history" className="text-stone-600 underline-offset-2 hover:underline dark:text-zinc-400">
            {t("views.hero.history")}
          </a>
        </div>

        <p className="mt-8 text-xs text-stone-400 dark:text-zinc-500">
          <Tx
            ns={WORDS}
            k="views.hero.powered"
            components={{
              dpyc: (
                <a
                  href="https://tollbooth-dpyc.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-600/90 hover:underline dark:text-amber-400/90"
                />
              ),
            }}
          />
        </p>
      </div>
    </section>
  );
}

function Feature({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
      <div className="mb-2 text-amber-500">{icon}</div>
      <div className="text-sm font-medium">{title}</div>
      <div className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-zinc-400">{body}</div>
    </div>
  );
}
