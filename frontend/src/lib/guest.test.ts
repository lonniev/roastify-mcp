// A guest can read the How-To guides and the welcome label demo without
// first signing in. The working pages (catalog, designs, bench, wallet)
// stay behind the gate; the tours that walk those pages stay there too.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { isHelpPath } from "./guides.ts";

const SRC = new URL("..", import.meta.url).pathname;
const read = (...bits: string[]) => readFileSync(join(SRC, ...bits), "utf8");

describe("isHelpPath", () => {
  it("is the How-To index and each guide, and nothing else", () => {
    assert.equal(isHelpPath("/help"), true);
    assert.equal(isHelpPath("/help/catalog"), true);
    assert.equal(isHelpPath("/help/wallet"), true);
    assert.equal(isHelpPath("/"), false);
    assert.equal(isHelpPath("/welcome"), false);
    assert.equal(isHelpPath("/catalog"), false);
    assert.equal(isHelpPath("/designs"), false);
    assert.equal(isHelpPath("/bench"), false);
    assert.equal(isHelpPath("/wallet"), false);
    assert.equal(isHelpPath("/profile"), false);
  });
});

describe("the signed-out shell offers the guides without a session", () => {
  const app = read("App.tsx");
  const hero = read("components", "Hero.tsx");
  const tourBtn = read("components", "TourButton.tsx");
  const welcome = readFileSync(join(SRC, "..", "public", "welcome", "index.html"), "utf8");

  it("renders the How-To routes in SignedOut, not only behind the gate", () => {
    // The signed-in Routes also list /help; a guest never reaches those, so
    // SignedOut must serve the same pages or a direct URL 404s for a stranger.
    const signedOut = app.slice(app.indexOf("function SignedOut"), app.indexOf("function Layout"));
    assert.match(signedOut, /isHelpPath\(pathname\)/);
    assert.match(signedOut, /<HelpIndex/);
    assert.match(signedOut, /<HowToPage/);
    assert.doesNotMatch(signedOut, /CatalogPage|DesignsPage|BenchPage|WalletPage|ProfilePage/);
  });

  it("the signed-out top bar and Hero link to /help and /welcome/", () => {
    const topBar = app.slice(app.indexOf("function TopBar"), app.indexOf("function Footer") > 0 ? app.indexOf("const languageLook") : app.length);
    assert.match(topBar, /to="\/help"/);
    assert.match(topBar, /href="\/welcome\/"/);
    assert.match(hero, /to="\/help"/);
    assert.match(hero, /href="\/welcome\/#history"/);
    assert.match(topBar, /ui\.nav\.guides/);
    assert.match(hero, /ui\.nav\.guides/);
    assert.match(hero, /views\.hero\.history/);
  });

  it("the sign-in tour stays on the gate, not on a guide a guest is reading", () => {
    const signedOut = app.slice(app.indexOf("function SignedOut"), app.indexOf("function Layout"));
    assert.match(signedOut, /useTour\("signin", \{ ready: !help \}\)/);
  });

  it("Show me is hidden until the visitor is signed in", () => {
    assert.match(tourBtn, /useAppShell/);
    assert.match(tourBtn, /if \(!session\.signedIn\) return null;/);
  });

  it("the static welcome page also points at the guides", () => {
    assert.match(welcome, /href="\/help"/);
    assert.match(welcome, /COLOMBIA/);
  });
});
