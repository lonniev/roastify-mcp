// The product is a portfolio of coffee products, not a "coffee line".

import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

const I18N = new URL("../i18n", import.meta.url).pathname;
// "line of text" / "origin line" / typographic "línea" are not this.
const FORBIDDEN = [
  /coffee line/i,
  /product line/i,
  /whole line/i,
  /línea de café/i,
  /gamme de café/i,
  /咖啡产品线/,
  /コーヒーライン/,
  /コーヒーのラインナップ/,
  /कॉफ़ी लाइन/,
  /कॉफ़ी की पूरी रेंज/,
];

describe("the locales do not call it a coffee line", () => {
  for (const file of readdirSync(I18N).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
    it(file, () => {
      const text = readFileSync(join(I18N, file), "utf8");
      for (const pat of FORBIDDEN) {
        assert.doesNotMatch(text, pat, `${file} still has ${pat}`);
      }
    });
  }
});
