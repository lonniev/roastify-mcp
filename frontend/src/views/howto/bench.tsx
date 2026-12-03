import type { Translate } from "../../i18n";
import type { Guide } from "./types";

export const bench = (t: Translate): Guide => ({
  claim: t("howto.bench.claim"),
  phenomenon: (
    <>
      <p>{t("howto.bench.p1")}</p>
      <p>{t("howto.bench.p2")}</p>
    </>
  ),
  facts: [
    [t("howto.bench.fact1"), t("howto.bench.fact1Body")],
    [t("howto.bench.fact2"), t("howto.bench.fact2Body")],
    [t("howto.bench.fact3"), t("howto.bench.fact3Body")],
  ],
  using: [
    { emoji: "📂", heading: t("howto.bench.open"), steps: [
      [t("howto.bench.open1"), t("howto.bench.open1Does")],
      [t("howto.bench.open2"), t("howto.bench.open2Does")],
    ]},
    { emoji: "✏️", heading: t("howto.bench.change"), steps: [
      [t("howto.bench.change1"), t("howto.bench.change1Does")],
      [t("howto.bench.change2"), t("howto.bench.change2Does")],
    ]},
    { emoji: "🎨", heading: t("howto.bench.make"), steps: [
      [t("howto.bench.make1"), t("howto.bench.make1Does")],
    ]},
  ],
  agent: {
    lead: t("howto.bench.agentLead"),
    say: t("howto.bench.agentSay"),
    does: t("howto.bench.agentDoes"),
    tools: ["roastify_generate_artwork", "roastify_artwork_status"],
  },
});
