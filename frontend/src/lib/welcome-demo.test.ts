// The Colombia before/after now lives on the Guide: two roast scales, the
// new dots marked, the name unchanged, and no live fetch of a design.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const src = readFileSync(new URL("../components/LabelDemo.tsx", import.meta.url), "utf8");

describe("the Guide label demo", () => {
  it("shows two versions of one Colombia label", () => {
    assert.equal([...src.matchAll(/>COLOMBIA</g)].length, 1);
    // One heading in the shared face; v1 and v2 both render it.
    assert.match(src, /version="v1"/);
    assert.match(src, /version="v2"/);
    assert.match(src, /level="Medium"/);
    assert.match(src, /level="Dark"/);
  });
  it("fills two dots on v1 and four on v2, and rings the two new ones", () => {
    assert.match(src, /filled=\{2\}/);
    assert.match(src, /filled=\{4\}/);
    assert.match(src, /ringed=\{0\}/);
    assert.match(src, /ringed=\{2\}/);
    assert.match(src, /ring \? "new /);
  });
  it("is static, and it does not call the MCP", () => {
    assert.doesNotMatch(src, /fetch\(|list_design_versions|generate_artwork|roastify_/);
  });
});
