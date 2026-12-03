import type { Translate } from "../../i18n";
import type { Guide } from "./types";

export const designs = (t: Translate): Guide => ({
  claim: t("howto.designs.claim"),
  phenomenon: (
    <>
      <p>{t("howto.designs.p1")}</p>
      <p>{t("howto.designs.p2")}</p>
    </>
  ),
  facts: [
    [t("howto.designs.fact1"), t("howto.designs.fact1Body")],
    [t("howto.designs.fact2"), t("howto.designs.fact2Body")],
    [t("howto.designs.fact3"), t("howto.designs.fact3Body")],
  ],
  using: [
    { emoji: "👀", heading: t("howto.designs.read"), steps: [
      [t("howto.designs.read1"), t("howto.designs.read1Does")],
      [t("howto.designs.read2"), t("howto.designs.read2Does")],
    ]},
    { emoji: "✨", heading: t("howto.designs.open"), steps: [
      [t("howto.designs.open1"), t("howto.designs.open1Does")],
    ]},
  ],
  agent: {
    lead: t("howto.designs.agentLead"),
    say: t("howto.designs.agentSay"),
    does: t("howto.designs.agentDoes"),
    tools: ["roastify_list_my_products", "roastify_get_my_product"],
  },
});
