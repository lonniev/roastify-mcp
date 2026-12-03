// A guest can read the Guide — intro, the Colombia history demo, and the
// How-To details — without first signing in. The working pages stay behind
// the gate. The signed-out chrome offers one "Guide" link, and no "What
// history preserves" navbar entry.

import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { guidePath, isHelpPath } from "./guides.ts";

const SRC = new URL("..", import.meta.url).pathname;
const read = (...bits: string[]) => readFileSync(join(SRC, ...bits), "utf8");

describe("isHelpPath", () => {
  it("is the Guide and its older /help/:page deep links, and nothing else", () => {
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

describe("the signed-out shell offers the Guide without a session", () => {
  const app = read("App.tsx");
  const hero = read("components", "Hero.tsx");
  const howTo = read("components", "HowTo.tsx");
  const tourBtn = read("components", "TourButton.tsx");
  const welcome = readFileSync(join(SRC, "..", "public", "welcome", "index.html"), "utf8");

  it("renders the Guide in SignedOut, not only behind the gate", () => {
    const signedOut = app.slice(app.indexOf("function SignedOut"), app.indexOf("function Layout"));
    assert.match(signedOut, /isHelpPath\(pathname\)/);
    assert.match(signedOut, /<HelpIndex/);
    assert.match(signedOut, /<HowToPage/);
    assert.doesNotMatch(signedOut, /CatalogPage|DesignsPage|BenchPage|WalletPage|ProfilePage/);
  });

  it("the signed-out top bar and Hero have one Guide link, and no history navbar link", () => {
    const topBar = app.slice(app.indexOf("function TopBar"), app.indexOf("const languageLook"));
    assert.match(topBar, /to="\/help"/);
    assert.doesNotMatch(topBar, /\/welcome/);
    assert.doesNotMatch(topBar, /views\.hero\.history/);
    assert.match(hero, /to="\/help"/);
    assert.doesNotMatch(hero, /\/welcome/);
    assert.doesNotMatch(hero, /views\.hero\.history/);
    assert.match(topBar, /ui\.nav\.guides/);
    assert.match(hero, /ui\.nav\.guides/);
  });

  it("the Guide page itself has the intro, the Colombia demo, and each page's details", () => {
    assert.match(howTo, /views\.howTo\.intro/);
    assert.match(howTo, /id="history"/);
    assert.match(howTo, /<LabelDemo/);
    assert.match(howTo, /GUIDED\.map\(\(p\) => <HowTo key=\{p\} page=\{p\} \/>\)/);
    assert.match(howTo, /<section id=\{page\}/);
    assert.match(howTo, /to=\{`\/help#\$\{page\}`\}/);
    assert.equal(guidePath("catalog"), "/help#catalog");
    assert.equal(guidePath("wallet"), "/help#wallet");
  });

  it("the sign-in tour stays on the gate, not on the Guide a guest is reading", () => {
    const signedOut = app.slice(app.indexOf("function SignedOut"), app.indexOf("function Layout"));
    assert.match(signedOut, /useTour\("signin", \{ ready: !help \}\)/);
  });

  it("Show me is hidden until the visitor is signed in", () => {
    assert.match(tourBtn, /useAppShell/);
    assert.match(tourBtn, /if \(!session\.signedIn\) return null;/);
  });

  it("inbound /welcome/#history is sent to the Guide demo, and /welcome/ itself still exists", () => {
    assert.match(welcome, /location\.hash === "#history"/);
    assert.match(welcome, /hashchange/);
    assert.match(welcome, /\/help#history/);
    assert.match(welcome, /href="\/help"/);
    assert.doesNotMatch(welcome, /tb-npub-field|Sign in to Roastify/);
  });
});
