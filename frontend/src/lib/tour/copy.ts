// What each tour says, step by step. Short: what the control is, what to
// do with it. Shared sign-in, wallet and account panels come from the package.

import { accountTour, signInTour, walletTour } from "@tollbooth-dpyc/web";
import { tr } from "../../i18n/index.ts";
import type { MessageKey } from "../../i18n/en.ts";
import type { Tour, TourStep } from "./types.ts";

type Placed = Omit<TourStep, "title" | "says">;

const GUIDE: Placed = { target: "shell.guide", side: "bottom", align: "end" };

function worded(page: string, steps: Placed[]): TourStep[] {
  return steps.map((s) => {
    const name = String(s.target);
    const key = name === "shell.guide" ? "lib.tour.guide"
      : `lib.tour.${page}.${name.startsWith(`${page}.`) ? name.slice(page.length + 1) : name}`;
    return {
      ...s,
      get title() { return tr(`${key}.title` as MessageKey); },
      get says() { return tr(`${key}.says` as MessageKey); },
    };
  });
}

export const TOURS: Record<Tour["page"], Tour> = {
  welcome: { page: "welcome", steps: worded("welcome", [
    { target: "welcome.title" },
    { target: "welcome.lede" },
    { target: "welcome.features", side: "top" },
  ])},

  signin: signInTour("signin"),

  catalog: { page: "catalog", steps: worded("catalog", [
    { target: "catalog.title" },
    { target: "catalog.coffees", guide: ["Read", "Coffees"] },
    { target: "catalog.packaging", guide: ["Read", "Packaging"], side: "top" },
    { target: "catalog.search", guide: ["Filter", "Filter"] },
    { target: "catalog.refresh", guide: ["Filter", "Refresh"] },
    GUIDE,
  ])},

  designs: { page: "designs", steps: worded("designs", [
    { target: "designs.list", guide: ["Read", "The cards"], side: "top" },
    { target: "designs.open", guide: ["Open", "Open"] },
    { target: "designs.refresh", guide: ["Read", "Refresh"] },
    GUIDE,
  ])},

  bench: { page: "bench", steps: worded("bench", [
    { target: "bench.picker", guide: ["Open", "Which design"] },
    { target: "bench.file", guide: ["Open", "Open design file"] },
    { target: "bench.map", guide: ["Change", "The layout"], side: "top" },
    { target: "bench.fields", guide: ["Change", "What it says"], side: "top" },
    { target: "bench.make", guide: ["Make", "Make artwork"] },
    GUIDE,
  ])},

  wallet: walletTour("wallet"),

  account: accountTour("account", worded("account", [
    { target: "account.language" },
    { target: "account.key", side: "top" },
    { target: "account.tutorial" },
  ])),
};
