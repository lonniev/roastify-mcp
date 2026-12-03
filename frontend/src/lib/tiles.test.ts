// Roast names follow the original top-up, and a ⏳ marks a tranche
// that expires within a day — including one already due.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { CreditTranche } from "@tollbooth-dpyc/web";
import { registerRoastify } from "../i18n/index.ts";
import { decorateTile, decorateTranche, expiresWithin24h } from "./tiles.ts";

await registerRoastify();

const HOUR = 60 * 60 * 1000;
const NOW = Date.parse("2026-12-02T22:00:00-05:00");

function tranche(amount: number, expiresAt: string | null): CreditTranche {
  return {
    id: "t1",
    amount_sats: amount,
    remaining_sats: amount,
    expires_at: expiresAt,
    created_at: null,
  };
}

describe("expiresWithin24h", () => {
  it("is false when there is no expiry", () => {
    assert.equal(expiresWithin24h(null, NOW), false);
  });
  it("is false more than a day out", () => {
    assert.equal(expiresWithin24h(new Date(NOW + 25 * HOUR).toISOString(), NOW), false);
  });
  it("is true within a day, and when already due", () => {
    assert.equal(expiresWithin24h(new Date(NOW + 23 * HOUR).toISOString(), NOW), true);
    assert.equal(expiresWithin24h(new Date(NOW).toISOString(), NOW), true);
    assert.equal(expiresWithin24h(new Date(NOW - HOUR).toISOString(), NOW), true);
  });
  it("is false for junk dates", () => {
    assert.equal(expiresWithin24h("not a date", NOW), false);
  });
});

describe("decorateTile", () => {
  it("names each known amount for its roast, and others as house blend", () => {
    assert.deepEqual(decorateTile(100), { name: "Green bean", mark: "🌱" });
    assert.deepEqual(decorateTile(500), { name: "City", mark: "🫘" });
    assert.deepEqual(decorateTile(1_000), { name: "Full city", mark: "☕" });
    assert.deepEqual(decorateTile(5_000), { name: "French roast", mark: "🔥" });
    assert.deepEqual(decorateTile(25_000), { name: "The bag", mark: "📦" });
    assert.deepEqual(decorateTile(7_500), { name: "House blend", mark: "🫘" });
  });
});

describe("decorateTranche", () => {
  it("uses the same names, and appends ⏳ when the tranche expires within a day", () => {
    // decorateTranche uses Date.now(); pin expiry relative to now so the
    // ⏳ branch is deterministic without injecting a clock.
    const due = new Date(Date.now() + HOUR).toISOString();
    const far = new Date(Date.now() + 48 * HOUR).toISOString();
    assert.equal(decorateTranche(tranche(100, far))?.mark, "🌱");
    assert.equal(decorateTranche(tranche(100, due))?.mark, "🌱⏳");
    assert.equal(decorateTranche(tranche(100, new Date(Date.now() - HOUR).toISOString()))?.mark, "🌱⏳");
    assert.equal(decorateTranche(tranche(500, far))?.name, "City");
    assert.equal(decorateTranche(tranche(1_000, due))?.name, "Full city");
    assert.equal(decorateTranche(tranche(5_000, far))?.mark, "🔥");
    assert.equal(decorateTranche(tranche(25_000, due))?.mark, "📦⏳");
    assert.equal(decorateTranche(tranche(99, far))?.mark, "🫘");
  });
  it("leaves a tranche with no expiry unmarked by the hourglass", () => {
    assert.equal(decorateTranche(tranche(1_000, null))?.mark, "☕");
  });
});
