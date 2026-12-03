// The tours against the pages they walk.
//
// A tour step names a control; if nothing draws that name the step is a
// blank. It abbreviates a guide step; if the guide no longer has it the two
// have drifted. And it speaks in a voice the owner set: what a thing is,
// briefly, with no clause about what it is not.

import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { lintTours } from "@tollbooth-dpyc/web";
import { registerRoastify } from "../../i18n/index.ts";
import en from "../../i18n/en.ts";
import { TOURS } from "./copy.ts";
import { TARGETS } from "./targets.ts";
import { TOUR_PAGES } from "./types.ts";

await registerRoastify();

const SRC = new URL("../..", import.meta.url).pathname;

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return sources(p);
    return f.endsWith(".tsx") ? [p] : [];
  });
}
const ALL_TSX = sources(SRC).map((p) => readFileSync(p, "utf8")).join("\n");

/// The control labels of a guide's `using` steps, read from its source: the
/// guides are JSX, which the test runner does not load. Each step's control
/// is a key into the English catalog, `[t("howto.<page>.<step>"), …]`.
function guideControls(page: string): string[] {
  const src = readFileSync(join(SRC, "views", "howto", `${page}.tsx`), "utf8");
  const words = en as Record<string, string>;
  return [...src.matchAll(/^\s+\[t\("(howto\.[^"]+)"\),/gm)].map((m) => words[m[1]] ?? m[1]);
}

const GUIDED = ["catalog", "designs", "bench", "wallet"];

describe("every page has its tour", () => {
  it("one per page named in TOUR_PAGES, and the page says so", () => {
    for (const p of TOUR_PAGES) {
      assert.ok(TOURS[p], `${p} has no tour`);
      assert.equal(TOURS[p].page, p);
      assert.ok(TOURS[p].steps.length >= 3, `${p} has too few steps`);
    }
  });
  it("every Roastify-guided page's tour ends on the (?)", () => {
    // Wallet uses the package tour, which has no How-To step.
    for (const p of ["catalog", "designs", "bench"]) {
      const steps = TOURS[p as keyof typeof TOURS].steps;
      assert.equal(steps.at(-1)?.target, "shell.guide", `${p}'s last step is ${String(steps.at(-1)?.target)}`);
    }
  });
  it("no tour visits the same control twice", () => {
    for (const [p, t] of Object.entries(TOURS)) {
      const seen = t.steps.map((s) => s.target);
      assert.equal(new Set(seen).size, seen.length, `${p} repeats a step`);
    }
  });
  it("every page's tour is asked for by that page's source", () => {
    const where: Record<string, string> = {
      welcome: "components/Hero.tsx",
      signin: "App.tsx",
      catalog: "components/CatalogPage.tsx",
      designs: "components/DesignsPage.tsx",
      bench: "components/BenchPage.tsx",
      wallet: "components/WalletPage.tsx",
      account: "components/ProfilePage.tsx",
    };
    for (const [page, file] of Object.entries(where)) {
      const src = readFileSync(join(SRC, file), "utf8");
      assert.match(src, new RegExp(`useTour\\("${page}"`), `${file} does not ask for the ${page} tour`);
    }
  });
});

describe("every step points at something drawn", () => {
  // The package's own names (tb.*) are drawn by the package's markup; this
  // site's registry holds only its own.
  const named = new Set<string>();
  for (const t of Object.values(TOURS)) for (const s of t.steps) {
    if (typeof s.target === "string" && !s.target.startsWith("tb.")) named.add(s.target);
  }

  it("each named target is in the registry", () => {
    for (const n of named) assert.ok((TARGETS as readonly string[]).includes(n), `${n} is not a registered target`);
  });
  it("each registered target is written into some page", () => {
    for (const n of TARGETS) {
      assert.ok(ALL_TSX.includes(`"${n}"`), `no page carries data-tour "${n}"`);
    }
  });
  it("each registered target is pointed at by some step", () => {
    for (const n of TARGETS) assert.ok(named.has(n), `${n} is registered but no step points at it`);
  });
});

describe("each step abbreviates a guide step that still exists", () => {
  for (const p of GUIDED) {
    it(`${p}`, () => {
      const controls = guideControls(p);
      assert.ok(controls.length > 3, `${p}'s guide reads as empty`);
      for (const s of TOURS[p as keyof typeof TOURS].steps) {
        if (!s.guide) continue;
        assert.ok(controls.includes(s.guide[1]), `${p}: the guide has no step "${s.guide[1]}"`);
      }
    });
  }
});

describe("the copy says what a thing is", () => {
  it("holds every tour to the package's voice", () => {
    assert.deepEqual(lintTours(TOURS), []);
  });
});
