// The static Colombia before/after on /welcome/: two roast scales, the
// new dots marked, the name unchanged, and no live fetch of a design.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const html = readFileSync(new URL("../../public/welcome/index.html", import.meta.url), "utf8");

describe("the welcome label demo", () => {
  it("shows two versions of one Colombia label", () => {
    assert.equal([...html.matchAll(/>COLOMBIA</g)].length, 2);
    assert.match(html, /class="[^"]*\blabel-v1\b/);
    assert.match(html, /class="[^"]*\blabel-v2\b/);
    assert.match(html, />Medium</);
    assert.match(html, />Dark</);
  });
  it("fills two dots on v1 and four on v2, and rings the two new ones", () => {
    const v1 = html.match(/<article class="label-front label-v1"[\s\S]*?<\/article>/)!;
    const v2 = html.match(/<article class="label-front label-v2"[\s\S]*?<\/article>/)!;
    assert.ok(v1 && v2, "both label fronts are in the page");
    const classes = (block: string) =>
      [...block.matchAll(/class="(roast-dot[^"]*)"/g)].map((m) => m[1].split(/\s+/));
    const on = (block: string) => classes(block).filter((c) => c.includes("on")).length;
    const ringed = (block: string) => classes(block).filter((c) => c.includes("new")).length;
    assert.equal(on(v1[0]), 2);
    assert.equal(on(v2[0]), 4);
    assert.equal(ringed(v1[0]), 0);
    assert.equal(ringed(v2[0]), 2);
  });
  it("is static: one short caption, and it does not call the MCP", () => {
    assert.match(html, /Every save is a commit\. You can always see what changed\./);
    assert.doesNotMatch(html, /fetch\(|list_design_versions|generate_artwork|roastify_/);
  });
  it("offers the How-To guides to a guest, without a sign-in", () => {
    assert.match(html, /href="\/help"/);
    assert.doesNotMatch(html, /tb-npub-field|Sign in to Roastify/);
  });
});
