import type { Translate } from "../../i18n";
import type { Guide } from "./types";

export const catalog = (t: Translate): Guide => ({
  claim: t("howto.catalog.claim"),
  phenomenon: (
    <>
      <p>{t("howto.catalog.p1")}</p>
      <p>{t("howto.catalog.p2")}</p>
    </>
  ),
  facts: [
    [t("howto.catalog.fact1"), t("howto.catalog.fact1Body")],
    [t("howto.catalog.fact2"), t("howto.catalog.fact2Body")],
    [t("howto.catalog.fact3"), t("howto.catalog.fact3Body")],
  ],
  using: [
    { emoji: "👀", heading: t("howto.catalog.read"), steps: [
      [t("howto.catalog.read1"), t("howto.catalog.read1Does")],
      [t("howto.catalog.read2"), t("howto.catalog.read2Does")],
    ]},
    { emoji: "🔎", heading: t("howto.catalog.filter"), steps: [
      [t("howto.catalog.filter1"), t("howto.catalog.filter1Does")],
      [t("howto.catalog.filter2"), t("howto.catalog.filter2Does")],
    ]},
  ],
  agent: {
    lead: t("howto.catalog.agentLead"),
    say: t("howto.catalog.agentSay"),
    does: t("howto.catalog.agentDoes"),
    tools: ["roastify_browse_catalog", "roastify_get_blend", "roastify_check_stock"],
  },
});
