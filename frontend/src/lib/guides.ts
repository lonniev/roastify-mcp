// Which pages have a How-To guide, and where each one lives.
// Guides bill nothing. A stranger can read them before connecting a key.

import { tr } from "../i18n/index.ts";
import type { MessageKey } from "../i18n/en.ts";

export const GUIDED = ["catalog", "designs", "bench", "wallet"] as const;
export type GuidedPage = (typeof GUIDED)[number];

export function isGuided(page: string): page is GuidedPage {
  return (GUIDED as readonly string[]).includes(page);
}

/** The working page a pathname belongs to, if it has a guide. */
export function guidedFromPath(pathname: string): GuidedPage | null {
  if (pathname === "/" || pathname === "") return "catalog";
  const top = pathname.replace(/^\//, "").split("/")[0];
  return top && isGuided(top) ? top : null;
}

export function guidePath(page: GuidedPage): string {
  return `/help/${page}`;
}

export function pageFromHelpPath(pathname: string): GuidedPage | null {
  const m = /^\/help\/([a-z]+)$/.exec(pathname);
  return m && isGuided(m[1]) ? m[1] : null;
}

/** The How-To index and each page's guide — readable signed out, no key required. */
export function isHelpPath(pathname: string): boolean {
  return pathname === "/help" || pathname.startsWith("/help/");
}

const EMOJI: Record<GuidedPage, string> = {
  catalog: "☕",
  designs: "📦",
  bench: "✨",
  wallet: "⚡️",
};

interface GuideMeta { title: string; emoji: string; eyebrow: string; said: string }

export const GUIDE_META = Object.fromEntries(Object.entries(EMOJI).map(([page, emoji]) => [page, {
  emoji,
  get title() { return tr(`lib.guides.${page}.title` as MessageKey); },
  get eyebrow() { return tr(`lib.guides.${page}.eyebrow` as MessageKey); },
  get said() { return tr(`lib.guides.${page}.said` as MessageKey); },
}])) as Record<GuidedPage, GuideMeta>;
