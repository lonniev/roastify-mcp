// The Profile "Live tutorial" switch persists under roastify:tour:v1,
// the same way GoodEarth's does, and turning it off keeps every page quiet.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeEach, describe, it } from "node:test";
import {
  configureTollbooth,
  readTourPrefs,
  replayAll,
  shouldRun,
  stopAll,
  tourStorageKey,
  writeTourPrefs,
} from "@tollbooth-dpyc/web";
import { TOUR_PAGES } from "./types.ts";

const store = new Map<string, string>();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, String(v)),
    removeItem: (k: string) => void store.delete(k),
  },
});

describe("the Profile Live tutorial switch", () => {
  beforeEach(() => {
    store.clear();
    configureTollbooth({ slug: "roastify", appName: "Roastify", mcpUrl: "/mcp" });
  });

  it("lives under roastify:tour:v1", () => {
    assert.equal(tourStorageKey(), "roastify:tour:v1");
  });

  it("a new device starts with the tutorial on, so each page would offer its tour", () => {
    assert.equal(readTourPrefs().on, true);
    for (const page of TOUR_PAGES) assert.equal(shouldRun(readTourPrefs(), page), true, page);
  });

  it("turning the switch off stores on:false and suppresses every page's tour", () => {
    writeTourPrefs(stopAll(readTourPrefs()));
    const stored = JSON.parse(store.get("roastify:tour:v1")!);
    assert.equal(stored.on, false);
    assert.equal(stored.replay, null);
    assert.equal(readTourPrefs().on, false);
    for (const page of TOUR_PAGES) assert.equal(shouldRun(readTourPrefs(), page), false, page);
  });

  it("turning the switch back on replays every tour", () => {
    writeTourPrefs(stopAll(readTourPrefs()));
    writeTourPrefs(replayAll(readTourPrefs()));
    const stored = JSON.parse(store.get("roastify:tour:v1")!);
    assert.equal(stored.on, true);
    assert.deepEqual(stored.toured, {});
    assert.equal(readTourPrefs().on, true);
    for (const page of TOUR_PAGES) assert.equal(shouldRun(readTourPrefs(), page), true, page);
  });

  it("Profile binds the switch through useTourSwitch", () => {
    const src = readFileSync(
      join(new URL("../../components/ProfilePage.tsx", import.meta.url).pathname),
      "utf8",
    );
    assert.match(src, /useTourSwitch/);
    assert.match(src, /tutorial\.setOn/);
    assert.match(src, /views\.profile\.tutorial/);
  });
});
